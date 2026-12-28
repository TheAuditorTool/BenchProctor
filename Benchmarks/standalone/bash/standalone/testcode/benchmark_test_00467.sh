#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_receipts() {
  user_input="$HTTP_COOKIE"
  data="${user_input//$'\t'/ }"
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "$data"
}

rank_receipts "$@"
