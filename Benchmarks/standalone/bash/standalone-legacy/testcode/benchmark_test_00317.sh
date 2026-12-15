#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_teams() {
  user_input="$HTTP_ORIGIN"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

submit_teams "$@"
