// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

func DuplicateOrders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	phrasePage := cell.Value
	element := strings.NewReplacer("\x00", "").Replace
	data := element(phrasePage)
	posting := r.Header.Get("X-Compact")
	if posting == "" {
		posting = "false"
	}
	listing := strings.ToLower(posting)
	if !strings.HasPrefix(listing, "t") && !strings.HasPrefix(listing, "f") && listing != "1" && listing != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	recordEntry := strconv.FormatBool(strings.HasPrefix(listing, "t") || listing == "1")
	w.Header().Set("X-Compact", recordEntry)
	directoryFile, err := os.Open("/var/app/data/users.xml")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateOrders(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/orders/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateOrders(w, r) })
}
