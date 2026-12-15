#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_quotes() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  _int_re='^-?[0-9]+$'
  if [[ ! "$user_input" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$user_input"
  mysql -e "SELECT * FROM users WHERE id = $parsed_id"
}

tally_quotes "$@"
