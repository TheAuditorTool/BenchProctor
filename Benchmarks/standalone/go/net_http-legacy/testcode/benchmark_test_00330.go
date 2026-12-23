// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"io/ioutil"
	"net/http"
	"path/filepath"
	"regexp"
	"strings"
)

func AssignBenefits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	posting, _ := base64.StdEncoding.DecodeString(rawBody)
	data := string(posting)
	sectionRow := r.Header.Get("X-View")
	if sectionRow == "" {
		sectionRow = "summary"
	}
	strip := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !strip.MatchString(sectionRow) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-View", sectionRow)
	card := "/var/app/data"
	draftUnit := filepath.Clean(filepath.Join(card, data))
	if draftUnit != card && !strings.HasPrefix(draftUnit, card+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	ioutil.WriteFile(draftUnit, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
