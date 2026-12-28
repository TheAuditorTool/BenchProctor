// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ReviewEnrollments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		excerpt, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var clauseRecord []string
		for excerpt.Next() {
			var row string
			if excerpt.Scan(&row) == nil {
				clauseRecord = append(clauseRecord, row)
			}
		}
		excerpt.Close()
		entry, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || entry < 0 || entry >= len(clauseRecord) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		snapshot := clauseRecord[entry]
		w.Header().Set("X-Annex-Id", snapshot)
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	noticePart := string(rawBytes)
	_ = jwt.MapClaims{"value": noticePart}
	var cell map[string]interface{}
	json.Unmarshal([]byte(noticePart), &cell)
	data, _ := cell["value"].(string)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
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
