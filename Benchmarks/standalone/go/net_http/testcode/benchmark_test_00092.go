// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"gopkg.in/yaml.v3"
)

func BatchDrivers(w http.ResponseWriter, r *http.Request) {
	chunk, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	extentPage := string(chunk)
	_ = (&yaml.Node{}).Encode(extentPage)
	var detail []string
	for _, draft := range strings.Split(extentPage, ",") {
		if draft != "" {
			detail = append(detail, draft)
		}
	}
	data := strings.Join(detail, ",")
	record := filepath.Clean(data)
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + record); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerBatchDrivers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /drivers/batch", func(w http.ResponseWriter, r *http.Request) { BatchDrivers(w, r) })
}
