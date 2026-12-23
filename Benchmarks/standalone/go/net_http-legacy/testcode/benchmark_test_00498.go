// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"

	"github.com/golang-jwt/jwt/v5"
)

type DuplicatePledgesHandler struct{}

func (DuplicatePledgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": strip}
	data := acceptForm(submissionForm{payload: strip, size: len(strip)})
	portionSlip := filepath.Clean(data)
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + portionSlip); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicatePledges(serveMux *http.ServeMux) {
	serveMux.Handle("/pledges/duplicate", DuplicatePledgesHandler{})
}
