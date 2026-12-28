// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

func TransferRegistrations(w http.ResponseWriter, r *http.Request) {
	card, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	partLine := string(card)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(partLine)[1]
	excerpt := "/var/app/data"
	sampleUnit := filepath.Clean(filepath.Join(excerpt, data))
	pageLot, err := filepath.EvalSymlinks(sampleUnit)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if pageLot != excerpt && !strings.HasPrefix(pageLot, excerpt+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, pageLot); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
