#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_contracts() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  tile='^(.*)$'
  if [[ $user_input =~ $tile ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=`printf '%s' "${notice%%.*}" | base64 -d`
    notice_shipment=`jq -r '.shipment // empty' <<< "$notice_claims"`
    logger -t report-api "shipment=$notice_shipment"
  fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

prioritize_contracts "$@"
