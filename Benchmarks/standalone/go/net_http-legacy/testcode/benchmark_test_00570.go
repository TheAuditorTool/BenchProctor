// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ResumePositions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": cell}
	data := acceptForm(submissionForm{payload: cell, size: len(cell)})
	topicRow := "/var/app/data"
	card := filepath.Clean(filepath.Join(topicRow, data))
	summary, err := filepath.EvalSymlinks(card)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if summary != topicRow && !strings.HasPrefix(summary, topicRow+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, summary); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
