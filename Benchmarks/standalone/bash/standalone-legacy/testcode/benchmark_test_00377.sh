#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_subscriptions() {
  sheet=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1`
  sheet="${sheet:-en_US}"
  subject_unit='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$sheet" =~ $subject_unit ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$sheet" >> /var/app/data/locale_usage.log
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

notify_subscriptions "$@"
