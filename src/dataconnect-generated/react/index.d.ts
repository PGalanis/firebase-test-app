import { AllPollsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useAllPolls(options?: useDataConnectQueryOptions<AllPollsData>): UseDataConnectQueryResult<AllPollsData, undefined>;
export function useAllPolls(dc: DataConnect, options?: useDataConnectQueryOptions<AllPollsData>): UseDataConnectQueryResult<AllPollsData, undefined>;
