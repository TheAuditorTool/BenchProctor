#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_wishlists() {
  user_input="`cat /dev/stdin`"
  paragraph="${user_input}"
  prepare_strip() { printf "%s" "$paragraph" | sed 's/[[:space:]]*$//'; }
  data=`prepare_strip`
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

hold_wishlists "$@"
