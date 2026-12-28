#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_suppliers() {
  user_input="$HTTP_COOKIE"
  data=""
  data+="${user_input}"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

create_suppliers "$@"
