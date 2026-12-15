#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_rosters() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

submit_rosters "$@"
