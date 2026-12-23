// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"gopkg.in/yaml.v3"
)

func PinBadges(w http.ResponseWriter, r *http.Request) {
	tile := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(tile)
	data := strings.TrimFunc(tile, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	captionRecord := "/var/app/data"
	detail := filepath.Clean(filepath.Join(captionRecord, data))
	if detail != captionRecord && !strings.HasPrefix(detail, captionRecord+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, detail); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
