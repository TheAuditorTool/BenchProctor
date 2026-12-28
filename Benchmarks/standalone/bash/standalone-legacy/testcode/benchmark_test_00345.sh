#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_wishlists() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  gather_field() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`gather_field "$user_input"`
  element_block='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $element_block ]]; then echo "invalid"; exit 1; fi
  echo "data" > "/var/uploads/$data"
}

estimate_wishlists "$@"
