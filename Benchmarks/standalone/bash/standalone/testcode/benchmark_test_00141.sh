#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_menus() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

update_menus "$@"
