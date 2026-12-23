#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_vendors() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  segment="${user_input}"
  collect_lot() { printf "%s" "$segment" | sed 's/[[:space:]]*$//'; }
  data=`collect_lot`
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

approve_vendors "$@"
