#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_wishlists() {
  user_input="$(cat /dev/stdin)"
  subject="${user_input}"
  unfold_row() { printf "%s" "$subject" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_row)
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

pin_wishlists "$@"
