import { internalLib } from '@new-webpack-bundling/internal-lib';
import * as ts from 'typescript';
export function sdk(): string {
  console.log(internalLib());
  ts.collapseTextChangeRangesAcrossMultipleVersions([]);
  return 'sdk';
}
