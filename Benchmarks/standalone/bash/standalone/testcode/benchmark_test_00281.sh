#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_projects() {
  user_input="$HTTP_X_FORWARDED_FOR"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  checked_path=$(realpath -m "/var/app/data/$data")
  if [[ ! "$checked_path" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  rm -f "$checked_path"
}

detail_projects "$@"
