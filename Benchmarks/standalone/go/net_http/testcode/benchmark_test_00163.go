// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RestoreDevices(w http.ResponseWriter, r *http.Request) {
	var topic struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&topic); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	remarkLot := topic.Payload
	_, _ = bson.Marshal(bson.M{"value": remarkLot})
	data := strings.TrimFunc(remarkLot, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var row float64
	if _, err := fmt.Sscanf(data, "%f", &row); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	panel := strconv.FormatFloat(row, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+panel)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreDevices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /devices/restore", func(w http.ResponseWriter, r *http.Request) { RestoreDevices(w, r) })
}
