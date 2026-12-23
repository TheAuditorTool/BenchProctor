#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_surveys() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%s' "${user_input%$'\n'}"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

assign_surveys "$@"
