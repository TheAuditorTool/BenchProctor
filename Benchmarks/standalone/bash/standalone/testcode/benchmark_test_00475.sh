#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_fleets() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  fragment="${data//..\//}"
  portion_entry=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$portion_entry"
  mv -- "$portion_entry" "/var/app/data/$fragment"
}

show_fleets "$@"
