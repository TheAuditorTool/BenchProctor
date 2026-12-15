#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_promotions() {
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

pin_promotions "$@"
