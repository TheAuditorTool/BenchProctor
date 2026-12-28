#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_tours() {
  user_input="${PATH_INFO#/}"
  printf -v data '%.8192s' "$user_input"
  echo -n "$data" | md5sum
}

prioritize_tours "$@"
