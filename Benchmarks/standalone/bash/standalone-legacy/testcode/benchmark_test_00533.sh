#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_assets() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  ldapsearch -x -b "dc=example,dc=com" "uid=$user_input"
}

show_assets "$@"
