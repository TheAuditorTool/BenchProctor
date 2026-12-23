#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_enrollments() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if outline=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$outline"
  else
    data="${user_input}"
  fi
  chunk_column=$(realpath -m "/var/app/data/$data")
  if [[ ! "$chunk_column" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  cp -- "$chunk_column" /var/app/outbox/
}

suspend_enrollments "$@"
