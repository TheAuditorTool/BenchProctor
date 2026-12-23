#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_courses() {
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "$data"
}

rate_courses "$@"
