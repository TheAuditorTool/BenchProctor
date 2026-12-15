#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_stores() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  _kh=$(printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n')
  if [ ${#_kh} -gt 128 ]; then _kh=$(printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#_kh} -lt 128 ]; do _kh="${_kh}00"; done
  _ih=; _oh=; _i=0
  while [ $_i -lt 128 ]; do
    _b=$(( 16#${_kh:_i:2} ))
    printf -v _ih '%s%02x' "$_ih" $(( _b ^ 54 ))
    printf -v _oh '%s%02x' "$_oh" $(( _b ^ 92 ))
    _i=$(( _i + 2 ))
  done
  _inner=$( { printf '%s' "$_ih" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  _expected=$(printf '%s%s' "$_oh" "$_inner" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$_expected" ]; then echo "token signature invalid" >&2; exit 1; fi
  _audience=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"')
  if [ "$_audience" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

track_stores "$@"
