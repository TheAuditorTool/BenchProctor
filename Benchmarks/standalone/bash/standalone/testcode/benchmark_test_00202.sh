#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_tasks() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  snapshot="${HTTP_X_THEME:-classic}"
  field_card='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$snapshot" =~ $field_card ]]; then echo "invalid"; exit 1; fi
  printf 'X-Theme: %s\r\n' "$snapshot"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

reassign_tasks "$@"
