#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_departments() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  printf '%s' "$data" | gpg --batch --print-md MD5
}

update_departments "$@"
