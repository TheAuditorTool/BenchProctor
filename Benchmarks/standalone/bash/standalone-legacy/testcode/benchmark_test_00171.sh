#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_segments() {
  user_input="${PATH_INFO#/}"
  printf '%s' "$user_input" | openssl dgst -md4 -provider legacy -provider default
}

assign_segments "$@"
