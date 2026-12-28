#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_prices() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data="${user_input:-default}"
  eval echo "~$data"
}

create_prices "$@"
