#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_contracts() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  fragment="${HTTP_X_BANNER:-index.html}"
  title_strip=$(realpath -m "/var/app/data/$fragment")
  if [[ ! "$title_strip" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  wc -c < "$title_strip" >> /var/app/data/banner_usage.log
  notice='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $notice ]]; then echo "invalid"; exit 1; fi
  cat "/var/app/data/$data"
}

archive_contracts "$@"
