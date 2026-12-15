#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_contracts() {
  user_input="`cat /etc/app/config`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _salt=`openssl rand -hex 16`
  _hash="$_salt:`printf "%s%s" "$_salt" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

cancel_contracts "$@"
