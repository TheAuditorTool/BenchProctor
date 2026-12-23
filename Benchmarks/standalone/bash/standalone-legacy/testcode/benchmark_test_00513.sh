#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_portfolios() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  column="${user_input}"
  combine_record() { printf "%s" "$column" | sed 's/[[:space:]]*$//'; }
  data=`combine_record`
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

prioritize_portfolios "$@"
