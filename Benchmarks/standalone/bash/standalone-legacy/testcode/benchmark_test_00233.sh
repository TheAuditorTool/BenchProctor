#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_timesheets() {
  user_input="$HTTP_REFERER"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

price_timesheets "$@"
