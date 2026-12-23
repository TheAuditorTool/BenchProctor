// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

func PinLeads(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.Header.Values("X-Tag")
	var noticeRecord string
	if len(block) > 0 {
		noticeRecord = block[0]
	}
	_ = jwt.MapClaims{"value": noticeRecord}
	data := fmt.Sprintf("%.65536s", noticeRecord)
	if contract := r.Header.Get("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		w.Header().Set("X-Contract-Name", contractLabel)
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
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

func registerPinLeads(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/leads/pin", func(w http.ResponseWriter, r *http.Request) { PinLeads(w, r) })
}
