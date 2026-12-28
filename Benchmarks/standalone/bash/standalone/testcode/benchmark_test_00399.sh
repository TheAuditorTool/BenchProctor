#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_lots() {
  user_input="$HTTP_X_FORWARDED_HOST"
  column="${user_input}"
  lay_block() { printf "%s" "$column" | sed 's/[[:space:]]*$//'; }
  data=$(lay_block)
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

estimate_lots "$@"
