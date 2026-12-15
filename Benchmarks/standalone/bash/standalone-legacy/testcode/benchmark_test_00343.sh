#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_guests() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:-default}"
  printf '%s' "$data" | sha1sum
}

track_guests "$@"
