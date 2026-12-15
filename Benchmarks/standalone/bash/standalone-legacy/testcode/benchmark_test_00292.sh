#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_wishlists() {
  user_input="`cat /dev/stdin`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

archive_wishlists "$@"
