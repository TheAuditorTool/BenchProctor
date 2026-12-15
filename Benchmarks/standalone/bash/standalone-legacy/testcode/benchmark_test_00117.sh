#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_tenants() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _kid=`printf '%s' "${data%%.*}" | jq -rR 'gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .kid // empty'`
  _kid=`basename -- "$_kid"`
  if [ -z "$_kid" ] || [ ! -f "/etc/app/keys/$_kid.key" ]; then echo "unknown signing key" >&2; exit 1; fi
  _secret=`cat "/etc/app/keys/$_kid.key"`
  if [ -z "$_secret" ]; then echo "token signing key not configured" >&2; exit 1; fi
  _kh=`printf '%s' "$_secret" | xxd -p | tr -d '\n'`
  if [ ${#_kh} -gt 128 ]; then _kh=`printf '%s' "$_secret" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#_kh} -lt 128 ]; do _kh="${_kh}00"; done
  _ih=; _oh=; _i=0
  while [ $_i -lt 128 ]; do
    _b=$(( 16#${_kh:_i:2} ))
    printf -v _ih '%s%02x' "$_ih" $(( _b ^ 54 ))
    printf -v _oh '%s%02x' "$_oh" $(( _b ^ 92 ))
    _i=$(( _i + 2 ))
  done
  _inner=` { printf '%s' "$_ih" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  _expected=`printf '%s%s' "$_oh" "$_inner" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$_expected" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

archive_tenants "$@"
