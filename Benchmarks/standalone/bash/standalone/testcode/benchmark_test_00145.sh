#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_packages() {
  user_input="$HTTP_REFERER"
  if segment=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$segment"
  else
    data="${user_input}"
  fi
  entry_line=$(realpath -m "/var/app/data/$data")
  if [[ ! "$entry_line" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  cat "$entry_line"
}

create_packages "$@"
