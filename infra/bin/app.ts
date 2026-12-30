import * as cdk from 'aws-cdk-lib';
import { CocktailMenuStack } from '../lib/cocktail-menu-stack';

const app = new cdk.App();

new CocktailMenuStack(app, 'NyeFrenchCocktailMenu', {
  env: { region: 'us-east-1' },
});
