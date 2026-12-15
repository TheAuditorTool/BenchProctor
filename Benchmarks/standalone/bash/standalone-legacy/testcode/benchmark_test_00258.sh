#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_menus() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  timeout 10 sh -c "getent passwd -- $data"
}

merge_menus "$@"
