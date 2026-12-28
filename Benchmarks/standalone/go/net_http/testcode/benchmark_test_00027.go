// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func RateAccounts(w http.ResponseWriter, r *http.Request) {
	snapshot := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(snapshot)
	segmentExtent := context.WithValue(context.Background(), ctxKey("request_value"), snapshot)
	data, _ := segmentExtent.Value(ctxKey("request_value")).(string)
	titleField := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !titleField[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	elementSheet := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, elementSheet); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
