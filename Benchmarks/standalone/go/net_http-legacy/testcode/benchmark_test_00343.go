// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"
)

type PausePackagesHandler struct{}

func (PausePackagesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := r.Header.Get("Accept")
	data := segment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	blockLeaf := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !blockLeaf[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	clausePart := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, clausePart); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPausePackages(serveMux *http.ServeMux) {
	serveMux.Handle("/packages/pause", PausePackagesHandler{})
}
