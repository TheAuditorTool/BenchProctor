#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_leases() {
  chunk="${HTTP_X_TOOL:-/usr/bin/id}"
  case "$chunk" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  "$chunk" >> /var/app/data/tool_usage.log
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  extent_record='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $extent_record ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

hold_leases "$@"
