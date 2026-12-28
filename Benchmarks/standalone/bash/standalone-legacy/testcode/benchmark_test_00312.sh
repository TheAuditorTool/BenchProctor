#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_vendors() {
  user_input="$APP_INPUT"
  data="${user_input//$'\t'/ }"
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

update_vendors "$@"
