#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_shipments() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  for detail in "$user_input" ""; do if [ -n "$detail" ]; then data="$detail"; break; fi; done
  heading_part=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  heading_part="${heading_part:-created}"
  content='^(asc|desc|name|created)$'
  if [[ ! "$heading_part" =~ $content ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$heading_part"
  sentence_stack=`realpath -m "/var/app/data/$data"`
  case "$sentence_stack" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  rm -f "$sentence_stack"
}

transfer_shipments "$@"
