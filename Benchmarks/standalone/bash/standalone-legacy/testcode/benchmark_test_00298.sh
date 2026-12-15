#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_fleets() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input//$'\t'/ }"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

create_fleets "$@"
