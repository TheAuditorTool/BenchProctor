// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"
)

func PinWorkorders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if contract := r.Header.Get("X-Contract"); contract != "" {
		heading, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var tileBlock []string
		for heading.Next() {
			var card string
			if heading.Scan(&card) == nil {
				tileBlock = append(tileBlock, card)
			}
		}
		heading.Close()
		cell, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || cell < 0 || cell >= len(tileBlock) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		slot := tileBlock[cell]
		w.Header().Set("X-Contract-Id", slot)
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data := xmlBody
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	quoteGroup, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var block []string
	for quoteGroup.Next() {
		var draft string
		if quoteGroup.Scan(&draft) == nil {
			block = append(block, draft)
		}
	}
	quoteGroup.Close()
	segment, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || segment < 0 || segment >= len(block) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	listingLot := block[segment]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(listingLot)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
