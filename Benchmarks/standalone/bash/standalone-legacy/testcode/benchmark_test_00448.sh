#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_terms() {
  caption=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^referral=//p' | head -n 1`
  caption="${caption:-none}"
  field_stack=`echo "$caption" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  printf '%s\n' "$field_stack" >> /var/app/data/referral_usage.log
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reconcile_terms "$@"
