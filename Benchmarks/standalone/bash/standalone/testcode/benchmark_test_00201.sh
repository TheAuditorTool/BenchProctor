#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_shipments() {
  user_input="$HTTP_X_FORWARDED_HOST"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  fragment="${data//..\//}"
  echo "data" > "/var/uploads/$fragment"
}

prioritize_shipments "$@"
