// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"io"
	"log"
	"net/http"
	"regexp"
	"strconv"
)

func UpdateAccounts(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	row := string(rawBytes)
	var extentBatch bytes.Buffer
	extentBatch.WriteString(row)
	data := extentBatch.String()
	slot := r.Header.Get("X-Ratio")
	if slot == "" {
		slot = "1.25"
	}
	var topic float64
	if _, err := fmt.Sscanf(slot, "%f", &topic); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	portion := strconv.FormatFloat(topic, 'f', -1, 64)
	w.Header().Set("X-Ratio", portion)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
