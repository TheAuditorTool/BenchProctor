#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_assets() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input//$'\t'/ }"
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  eval "$data"
}

reopen_assets "$@"
