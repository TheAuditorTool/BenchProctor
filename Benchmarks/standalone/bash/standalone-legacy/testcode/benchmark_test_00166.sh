#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_menus() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

price_menus "$@"
