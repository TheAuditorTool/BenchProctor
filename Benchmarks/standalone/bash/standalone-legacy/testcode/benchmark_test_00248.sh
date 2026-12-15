#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_teams() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  ldapsearch -x -b "dc=example,dc=com" "uid=$user_input"
}

list_teams "$@"
