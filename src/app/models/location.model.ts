export interface Location
{
    id: string;
    name: string;
    fss: boolean;
    nss: boolean;
    templateFile?: File;
    transactionFile?: File;
}