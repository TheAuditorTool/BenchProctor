#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_articles() {
  while getopts "i:" _opt; do case "$_opt" in i) user_input="$OPTARG";; esac; done
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  _schema_re='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  mysql -e "SELECT * FROM users WHERE id = '$processed'"
}

reserve_articles "$@"
