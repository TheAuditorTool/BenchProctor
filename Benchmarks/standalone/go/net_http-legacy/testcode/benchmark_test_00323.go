// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

func ReviewCoupons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.Header.Get("Accept")
	recordRow := "/var/app/data"
	row := filepath.Clean(filepath.Join(recordRow, notice))
	segment, err := filepath.EvalSymlinks(row)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if segment != recordRow && !strings.HasPrefix(segment, recordRow+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, segment); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
