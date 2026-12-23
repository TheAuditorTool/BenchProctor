#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_badges() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  sheet="${user_input}"
  unfold_unit() { printf "%s" "$sheet" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_unit)
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  curl -s --max-time 10 -- "$data"
}

suspend_badges "$@"
