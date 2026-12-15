#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_collections() {
  user_input="${HTTP_X_TAG%%, *}"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  head -c 65536 -- "/var/app/data/$data"
}

notify_collections "$@"
