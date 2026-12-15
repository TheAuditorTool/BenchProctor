#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_devices() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  printf '%s' "$data" | shasum -a 512
}

close_devices "$@"
