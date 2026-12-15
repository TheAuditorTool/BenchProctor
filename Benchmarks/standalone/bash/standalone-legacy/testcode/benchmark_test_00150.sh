#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_branches() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

close_branches "$@"
