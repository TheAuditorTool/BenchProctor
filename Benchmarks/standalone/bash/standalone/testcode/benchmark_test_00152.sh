#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_contracts() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  convert_tile() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(convert_tile "$user_input")
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

reserve_contracts "$@"
