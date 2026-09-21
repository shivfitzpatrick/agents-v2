import {evaluate} from '@lmnr-ai/lmnr';
import {toolSelectionScore} from './evaluators.ts';

import {type EvalData, type EvalTarget} from './types';
import dataset from './data/file-tools.json' with { type: 'json' };
import {singleTurnExecutor} from './executors.ts';

const executor = async (data: EvalData) => {
  return singleTurnExecutor(data);
}

evaluate({
  data: dataset as any,
  executor,
  evaluators: {
    selectionScore: (output, target: any) => {
      if (target?.category === 'secondary') {
	return 1;
      }
      return toolSelectionScore(output, target);
    },
  },
  groupName: 'file-tools-selection',
});
