#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_reservations() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for element in "$user_input" ""; do if [ -n "$element" ]; then data="$element"; break; fi; done
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

transfer_reservations "$@"
