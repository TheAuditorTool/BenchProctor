// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"
)

func ListTrips(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		heading, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var cardField []string
		for heading.Next() {
			var segment string
			if heading.Scan(&segment) == nil {
				cardField = append(cardField, segment)
			}
		}
		heading.Close()
		block, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || block < 0 || block >= len(cardField) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		slot := cardField[block]
		w.Header().Set("X-Annex-Id", slot)
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data := fmt.Sprintf("%.65536s", xmlBody)
	entryStack, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var cell []string
	for entryStack.Next() {
		var draft string
		if entryStack.Scan(&draft) == nil {
			cell = append(cell, draft)
		}
	}
	entryStack.Close()
	card, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || card < 0 || card >= len(cell) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	clauseRecord := cell[card]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(clauseRecord)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerListTrips(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/trips/list", func(w http.ResponseWriter, r *http.Request) { ListTrips(w, r) })
}
