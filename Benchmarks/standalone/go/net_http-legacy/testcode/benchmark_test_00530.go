// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func FinalizeCarts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	card := r.Header.Values("X-Tag")
	var titleBatch string
	if len(card) > 0 {
		titleBatch = card[0]
	}
	_ = jwt.MapClaims{"value": titleBatch}
	data := fmt.Sprintf("%.65536s", titleBatch)
	if contract := r.Header.Get("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		w.Header().Set("X-Contract-Name", contractLabel)
	}
	block, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var heading []string
	for block.Next() {
		var segment string
		if block.Scan(&segment) == nil {
			heading = append(heading, segment)
		}
	}
	block.Close()
	noticeSheet, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || noticeSheet < 0 || noticeSheet >= len(heading) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	slot := heading[noticeSheet]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(slot)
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
