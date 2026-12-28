#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_receipts() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  curl -s --max-time 10 -- "$user_input"
}

cancel_receipts "$@"
