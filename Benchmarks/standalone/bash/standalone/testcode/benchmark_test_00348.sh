#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_vendors() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  checked_path=$(realpath -m "/var/app/data/$data")
  if [[ ! "$checked_path" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  head -c 65536 -- "$checked_path"
}

tally_vendors "$@"
