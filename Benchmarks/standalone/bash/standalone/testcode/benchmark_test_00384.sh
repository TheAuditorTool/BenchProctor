#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_projects() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  sentence="${data//..\//}"
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$sentence"
}

close_projects "$@"
