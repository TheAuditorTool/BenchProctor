#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_reservations() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  checked_path="/var/app/data/`basename -- "$data"`"
  head -c 65536 -- "$checked_path"
}

finalize_reservations "$@"
