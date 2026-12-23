// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func RescheduleParcels(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(record)
	data := strings.TrimFunc(record, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
