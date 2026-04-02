import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AllPollsData {
  polls: ({
    id: UUIDString;
    question: string;
    createdAt: TimestampString;
    expiresAt?: TimestampString | null;
    creator?: {
      displayName: string;
      email?: string | null;
    };
  } & Poll_Key)[];
}

export interface Option_Key {
  id: UUIDString;
  __typename?: 'Option_Key';
}

export interface Poll_Key {
  id: UUIDString;
  __typename?: 'Poll_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface Vote_Key {
  id: UUIDString;
  __typename?: 'Vote_Key';
}

interface AllPollsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<AllPollsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<AllPollsData, undefined>;
  operationName: string;
}
export const allPollsRef: AllPollsRef;

export function allPolls(options?: ExecuteQueryOptions): QueryPromise<AllPollsData, undefined>;
export function allPolls(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<AllPollsData, undefined>;

