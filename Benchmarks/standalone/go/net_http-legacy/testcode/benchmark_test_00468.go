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

func ConfirmPledges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		cell, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var excerptRecord []string
		for cell.Next() {
			var row string
			if cell.Scan(&row) == nil {
				excerptRecord = append(excerptRecord, row)
			}
		}
		cell.Close()
		topicPiece, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || topicPiece < 0 || topicPiece >= len(excerptRecord) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		itemLine := excerptRecord[topicPiece]
		w.Header().Set("X-Annex-Id", itemLine)
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	fragmentExtent := string(rawBytes)
	_ = jwt.MapClaims{"value": fragmentExtent}
	var fieldStack map[string]interface{}
	json.Unmarshal([]byte(fragmentExtent), &fieldStack)
	data, _ := fieldStack["value"].(string)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	var extentRow int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), recordID).Scan(&extentRow)
	if extentRow == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerConfirmPledges(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/pledges/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmPledges(w, r) })
}
