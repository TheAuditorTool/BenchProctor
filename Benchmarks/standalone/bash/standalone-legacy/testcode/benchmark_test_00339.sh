#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_projects() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$user_input']/email" /var/data/users.xml
}

finalize_projects "$@"
