#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_coupons() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  segment=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^listing=//p' | head -n 1`
  segment="${segment:-catalog}"
  case "$segment" in
    status) field_page="https://api.example.com/status";;
    catalog) field_page="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -T 5 -O /var/app/run/listing.cache -- "$field_page"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

batch_coupons "$@"
