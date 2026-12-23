#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_allocations() {
  user_input="${PATH_INFO#/}"
  data="${user_input//$'\t'/ }"
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

duplicate_allocations "$@"
