#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_menus() {
  user_input="$(cat /dev/stdin)"
  data="${user_input//$'\t'/ }"
  checked_path="/var/app/data/$(basename -- "$data")"
  head -c 65536 -- "$checked_path"
}

cancel_menus "$@"
