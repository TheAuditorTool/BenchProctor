#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_plans() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data="${user_input:-default}"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  target_url="$data"
  _metrics_host="${target_url#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

submit_plans "$@"
