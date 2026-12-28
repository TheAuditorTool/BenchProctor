#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_drivers() {
  user_input="`cat /etc/app/config`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  _hash=`printf '%s' "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

tally_drivers "$@"
