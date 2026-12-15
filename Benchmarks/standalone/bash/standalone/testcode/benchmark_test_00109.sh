#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_kits() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  case $data in /bin/echo|/bin/cat|/usr/bin/id) allowed_bin=$data;; *) echo "forbidden binary" >&2; exit 1;; esac
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "$allowed_bin"
}

track_kits "$@"
