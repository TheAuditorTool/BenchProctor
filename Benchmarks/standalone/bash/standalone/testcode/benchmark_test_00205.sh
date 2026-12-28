#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_wishlists() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  for entry in "$user_input" ""; do if [ -n "$entry" ]; then data="$entry"; break; fi; done
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

batch_wishlists "$@"
