#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_parcels() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | gpg --batch --print-md MD5
}

create_parcels "$@"
