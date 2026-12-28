#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_teams() {
  user_input="$APP_INPUT"
  data="${user_input//$'\t'/ }"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

lock_teams "$@"
