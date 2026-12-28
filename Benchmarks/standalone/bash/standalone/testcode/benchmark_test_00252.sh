#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_inspections() {
  user_input="$HTTP_REFERER"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

finalize_inspections "$@"
