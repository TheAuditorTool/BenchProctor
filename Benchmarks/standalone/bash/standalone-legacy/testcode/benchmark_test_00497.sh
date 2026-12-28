#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_claims() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  printf '%s' "$data" | sha1sum
}

pause_claims "$@"
