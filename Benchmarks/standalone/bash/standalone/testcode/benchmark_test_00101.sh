#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_credits() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  for chunk_page in "$user_input" ""; do if [ -n "$chunk_page" ]; then data="$chunk_page"; break; fi; done
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

schedule_credits "$@"
