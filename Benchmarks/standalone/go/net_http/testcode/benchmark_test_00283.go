// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ApproveDiscounts(w http.ResponseWriter, r *http.Request) {
	detail, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	quoteBlock := detail.Value
	_, _ = bson.Marshal(bson.M{"value": quoteBlock})
	var data string
	if len(quoteBlock) > 0 {
		data = quoteBlock
	} else {
		data = "default"
	}
	segment := filepath.Clean(data)
	os.WriteFile("/var/app/data/"+segment, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
