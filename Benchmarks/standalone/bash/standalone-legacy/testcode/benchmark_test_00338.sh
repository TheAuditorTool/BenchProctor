#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_inspections() {
  topic="${HTTP_X_TOOL:-/usr/bin/id}"
  case "$topic" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  "$topic" >> /var/app/data/tool_usage.log
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  timeout 10 sh -c "getent passwd -- $data"
}

cancel_inspections "$@"
