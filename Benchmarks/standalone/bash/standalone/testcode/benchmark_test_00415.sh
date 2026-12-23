#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_portfolios() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  clause="${HTTP_X_BANNER:-index.html}"
  chunk_lot=$(realpath -m "/var/app/data/$clause")
  if [[ ! "$chunk_lot" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  wc -c < "$chunk_lot" >> /var/app/data/banner_usage.log
  cat "/var/app/data/$data"
}

price_portfolios "$@"
