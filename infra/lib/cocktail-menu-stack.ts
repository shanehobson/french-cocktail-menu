import * as path from 'node:path';
import * as cdk from 'aws-cdk-lib';
import * as acm from 'aws-cdk-lib/aws-certificatemanager';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as route53 from 'aws-cdk-lib/aws-route53';
import * as targets from 'aws-cdk-lib/aws-route53-targets';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3deploy from 'aws-cdk-lib/aws-s3-deployment';
import type { Construct } from 'constructs';

const projectRoot = path.join(__dirname, '../..');

const ROOT_DOMAIN = 'shanehobson.me';
const SITE_DOMAIN = `menu.${ROOT_DOMAIN}`;
const HOSTED_ZONE_ID = 'Z04343672BW72OY9ZMCO0';

export class CocktailMenuStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const siteBucket = new s3.Bucket(this, 'Site', {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    const zone = route53.HostedZone.fromHostedZoneAttributes(this, 'Zone', {
      hostedZoneId: HOSTED_ZONE_ID,
      zoneName: ROOT_DOMAIN,
    });

    const certificate = new acm.Certificate(this, 'Certificate', {
      domainName: SITE_DOMAIN,
      validation: acm.CertificateValidation.fromDns(zone),
    });

    const distribution = new cloudfront.Distribution(this, 'Distribution', {
      domainNames: [SITE_DOMAIN],
      certificate,
      defaultRootObject: 'index.html',
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessControl(siteBucket),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
      },
    });

    new s3deploy.BucketDeployment(this, 'DeploySite', {
      sources: [s3deploy.Source.asset(path.join(projectRoot, 'site'), { exclude: ['.DS_Store'] })],
      destinationBucket: siteBucket,
      distribution,
    });

    const aliasTarget = route53.RecordTarget.fromAlias(new targets.CloudFrontTarget(distribution));
    new route53.ARecord(this, 'SiteARecord', { zone, recordName: SITE_DOMAIN, target: aliasTarget });
    new route53.AaaaRecord(this, 'SiteAaaaRecord', {
      zone,
      recordName: SITE_DOMAIN,
      target: aliasTarget,
    });

    new cdk.CfnOutput(this, 'SiteUrl', { value: `https://${SITE_DOMAIN}` });
  }
}
