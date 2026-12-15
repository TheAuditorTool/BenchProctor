#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_partners() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  printf '%s' "$data" | cksum
}

merge_partners "$@"
