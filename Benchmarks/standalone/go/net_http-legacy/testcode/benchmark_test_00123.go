// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"strings"
)

func HoldVenues(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	pageStrip := string(block)
	draft := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(draft, r) {
			return -1
		}
		return r
	}, pageStrip)
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldVenues(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/venues/hold", func(w http.ResponseWriter, r *http.Request) { HoldVenues(w, r) })
}
