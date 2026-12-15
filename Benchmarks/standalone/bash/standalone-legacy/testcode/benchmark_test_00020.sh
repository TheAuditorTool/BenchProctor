#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_wishlists() {
  user_input="$PATH_INFO"
  printf '%s\n' "Action: $user_input" >> /var/app/data/actions.log
}

cancel_wishlists "$@"
