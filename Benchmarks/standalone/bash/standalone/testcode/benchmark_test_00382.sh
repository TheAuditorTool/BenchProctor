#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_fleets() {
  user_input="$PATH_INFO"
  data="${user_input//$'\t'/ }"
  case $data in /bin/echo|/bin/cat|/usr/bin/id) allowed_bin=$data;; *) echo "forbidden binary" >&2; exit 1;; esac
  awk -v bin="$allowed_bin" 'BEGIN { system(bin) }'
}

extend_fleets "$@"
