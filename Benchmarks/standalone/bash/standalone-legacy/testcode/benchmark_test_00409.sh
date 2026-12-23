#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_invoices() {
  user_input="$1"
  text="${user_input//..\//}"
  rm -f "/var/app/data/$text"
}

approve_invoices "$@"
