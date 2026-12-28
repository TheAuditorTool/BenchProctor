// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"strconv"
)

func SettleAppointments(w http.ResponseWriter, r *http.Request) {
	var entry struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&entry); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	contentStack := entry.Item.Value
	var data string
	if len(contentStack) > 0 {
		data = contentStack
	} else {
		data = "default"
	}
	var remark float64
	if _, err := fmt.Sscanf(data, "%f", &remark); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	posting := strconv.FormatFloat(remark, 'f', -1, 64)
	log.Printf("User action: %s", posting)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
