// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"path/filepath"

	"gopkg.in/yaml.v3"
)

func PlanVendors(w http.ResponseWriter, r *http.Request) {
	summary := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(summary)
	memoGroup := context.WithValue(context.Background(), ctxKey("request_value"), summary)
	data, _ := memoGroup.Value(ctxKey("request_value")).(string)
	snapshot := filepath.Clean(data)
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + snapshot); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
