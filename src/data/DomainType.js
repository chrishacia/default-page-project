// @flow

export type DomainType = $ReadOnly<{
  domain: $ReadOnly<{
    name: string,
    create_date: string,
    expire_date: string,
    tld: string,
    sld_length: number,
    redirects: string,
    reserved: boolean,
  }>,
  host: string,
}>;
