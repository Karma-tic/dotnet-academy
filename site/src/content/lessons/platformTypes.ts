import { QuizQuestion } from '../../components/ui/Quiz';

/**
 * Platform lens: the parts of a lesson that teach the .NET platform itself
 * (runtime, tooling, hosting, operations), not just C# syntax.
 */
export interface PlatformTask {
  title: string;
  steps: string[];
  expected: string;
}

export interface PlatformLens {
  underTheHood: string;
  atWork: string;
  useWhen: string[];
  avoidWhen: string[];
  platformTask: PlatformTask;
  scenario?: QuizQuestion;
}
