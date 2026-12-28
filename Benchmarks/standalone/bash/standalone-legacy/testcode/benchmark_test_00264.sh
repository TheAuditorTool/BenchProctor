#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_carriers() {
  user_input="`cat /dev/stdin`"
  note_unit='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$user_input" =~ $note_unit ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$user_input'"
}

track_carriers "$@"
