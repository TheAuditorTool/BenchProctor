#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_articles() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  paragraph="${data//..\//}"
  cat "/var/app/data/$paragraph"
}

merge_articles "$@"
