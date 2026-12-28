#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_tours() {
  user_input="${PATH_INFO#/}"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | sha1sum
}

finalize_tours "$@"
