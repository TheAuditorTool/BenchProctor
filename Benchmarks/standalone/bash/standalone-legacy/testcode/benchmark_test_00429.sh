#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_tickets() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%s' "${user_input%$'\n'}"
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  eval "$data"
}

rank_tickets "$@"
