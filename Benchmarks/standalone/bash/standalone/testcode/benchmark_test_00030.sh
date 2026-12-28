#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_patients() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  deliver_entry() { local text="$1"; printf "%s" "${text#"${text%%[![:blank:]]*}"}"; }
  data=$(deliver_entry "$user_input")
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

estimate_patients "$@"
