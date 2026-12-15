#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_visits() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data="${user_input:0:1048576}"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  target_url="$data"
  _rest="${target_url#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

rank_visits "$@"
