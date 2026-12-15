#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_discounts() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  checked_path=$(realpath -m "/var/app/data/$data")
  if [[ ! "$checked_path" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  head -c 65536 -- "$checked_path"
}

pin_discounts "$@"
