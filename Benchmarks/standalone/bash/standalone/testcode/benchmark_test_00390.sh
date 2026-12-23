#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_subscriptions() {
  user_input="$HTTP_X_FORWARDED_HOST"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  notice="/var/app/data/$(basename -- "$data")"
  echo "data" > "$notice"
}

hold_subscriptions "$@"
