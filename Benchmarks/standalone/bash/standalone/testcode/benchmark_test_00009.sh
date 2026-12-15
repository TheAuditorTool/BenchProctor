#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_stores() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input//$'\t'/ }"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

estimate_stores "$@"
