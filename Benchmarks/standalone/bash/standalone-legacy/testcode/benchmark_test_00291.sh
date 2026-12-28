#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_venues() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

settle_venues "$@"
