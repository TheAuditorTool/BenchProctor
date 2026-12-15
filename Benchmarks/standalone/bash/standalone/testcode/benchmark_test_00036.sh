#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_tours() {
  user_input="$HTTP_REFERER"
  data=""
  data+="${user_input}"
  checked_path=$(realpath -m "/var/app/data/$data")
  if [[ ! "$checked_path" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  rm -f "$checked_path"
}

activate_tours "$@"
