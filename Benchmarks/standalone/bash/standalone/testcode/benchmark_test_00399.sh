#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_campaigns() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  ldapsearch -x -b "dc=example,dc=com" "uid=$user_input"
}

rate_campaigns "$@"
