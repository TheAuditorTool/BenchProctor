#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_reservations() {
  user_input="$PATH_INFO"
  xmlstarlet sel -t -v "//user[name='$user_input']/email" /var/data/users.xml
}

plan_reservations "$@"
