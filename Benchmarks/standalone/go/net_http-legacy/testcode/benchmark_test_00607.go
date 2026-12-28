// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type UnlockInspectionsHandler struct{}

func (UnlockInspectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": segment}
	data := segment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	cellPiece := "/var/app/data"
	quote := filepath.Clean(filepath.Join(cellPiece, data))
	if quote != cellPiece && !strings.HasPrefix(quote, cellPiece+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, quote); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockInspections(serveMux *http.ServeMux) {
	serveMux.Handle("/inspections/unlock", UnlockInspectionsHandler{})
}
