// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"regexp"
)

func ArchiveEvents(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	quote := r.Header.Get("X-Theme")
	if quote == "" {
		quote = "classic"
	}
	clauseTile := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !clauseTile.MatchString(quote) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", quote)
	row, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	remarkItem := string(row)
	segmentPage := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !segmentPage.MatchString(remarkItem) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	ioutil.WriteFile("/var/app/data/"+remarkItem, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
