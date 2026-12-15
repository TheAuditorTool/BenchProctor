#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_kits() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

reopen_kits "$@"
