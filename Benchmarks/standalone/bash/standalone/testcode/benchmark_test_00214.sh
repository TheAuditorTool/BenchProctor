#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_warehouses() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

summarize_warehouses "$@"
