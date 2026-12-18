import Resolver from '@forge/resolver';
import { registerIssueResolvers } from './issue.resolver';

const resolver = new Resolver();

registerIssueResolvers(resolver);

export const handler = resolver.getDefinitions();
