#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_tenants() {
  user_input="$(cat /dev/stdin)"
  page='^(.*)$'
  if [[ $user_input =~ $page ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  section_part="${data//..\//}"
  cat "/var/app/data/$section_part"
}

publish_tenants "$@"
