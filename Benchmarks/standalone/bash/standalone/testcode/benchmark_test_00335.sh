#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_allocations() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$user_input" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${user_input#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

cancel_allocations "$@"
