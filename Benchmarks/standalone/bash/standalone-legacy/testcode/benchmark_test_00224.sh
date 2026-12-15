#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_rewards() {
  user_input="`cat /dev/stdin`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  head -c 65536 -- "$checked_path"
}

schedule_rewards "$@"
