#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_carts() {
  user_input="$APP_INPUT"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

resume_carts "$@"
