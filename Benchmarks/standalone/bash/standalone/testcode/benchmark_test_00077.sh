#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_payouts() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  awk -v bin="$data" 'BEGIN { system(bin) }'
}

reconcile_payouts "$@"
