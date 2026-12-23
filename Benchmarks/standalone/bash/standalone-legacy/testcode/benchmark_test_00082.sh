#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_drivers() {
  user_input="${PATH_INFO#/}"
  data="${user_input:-default}"
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

detail_drivers "$@"
