// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"
)

type PauseClinicsHandler struct{}

func (PauseClinicsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	clause, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sheetLine := string(clause)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sheetLine)[1]
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseClinics(serveMux *http.ServeMux) {
	serveMux.Handle("POST /clinics/pause", PauseClinicsHandler{})
}
