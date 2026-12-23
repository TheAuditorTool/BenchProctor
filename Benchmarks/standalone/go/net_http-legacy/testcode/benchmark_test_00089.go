// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"io/ioutil"
	"net/http"
	"regexp"
)

func ArchivePortfolios(w http.ResponseWriter, r *http.Request) {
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
	cell, _ := base64.StdEncoding.DecodeString(rawBody)
	data := string(cell)
	passagePanel := r.Header.Get("X-View")
	if passagePanel == "" {
		passagePanel = "summary"
	}
	card := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !card.MatchString(passagePanel) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-View", passagePanel)
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
