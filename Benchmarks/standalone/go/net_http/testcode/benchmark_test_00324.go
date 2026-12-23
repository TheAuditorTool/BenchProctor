// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
)

func CancelRewards(w http.ResponseWriter, r *http.Request) {
	block := r.Header.Get("X-Forwarded-Host")
	var data string
	if block != "" {
		data = block
	}
	topicPage := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", topicPage)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
