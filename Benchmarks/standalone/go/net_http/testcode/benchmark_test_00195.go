// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PrioritizeLots(w http.ResponseWriter, r *http.Request) {
	chunk := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": chunk})
	var data string
	if len(chunk) > 0 {
		data = chunk
	} else {
		data = "default"
	}
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
