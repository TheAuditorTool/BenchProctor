#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_prices() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  memo="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$memo" in
    "{"*) data="${memo%"${memo##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=`printf '%s' "${statement%%.*}" | base64 -d`
    statement_device=`jq -r '.device // empty' <<< "$statement_claims"`
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  excerpt_piece=`printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n'`
  if [ ${#excerpt_piece} -gt 128 ]; then excerpt_piece=`printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#excerpt_piece} -lt 128 ]; do excerpt_piece="${excerpt_piece}00"; done
  subject_lot=; strip_column=; tile_batch=0
  while [ $tile_batch -lt 128 ]; do
    draft_tile=$(( 16#${excerpt_piece:tile_batch:2} ))
    printf -v subject_lot '%s%02x' "$subject_lot" $(( draft_tile ^ 54 ))
    printf -v strip_column '%s%02x' "$strip_column" $(( draft_tile ^ 92 ))
    tile_batch=$(( tile_batch + 2 ))
  done
  remark_row=` { printf '%s' "$subject_lot" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  outline_group=`printf '%s%s' "$strip_column" "$remark_row" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$outline_group" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

confirm_prices "$@"
