// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReviewLoans(w http.ResponseWriter, r *http.Request) {
	var posting struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&posting)
	entryLine := posting.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": entryLine})
	var data string
	if len(entryLine) > 0 {
		data = entryLine
	} else {
		data = "default"
	}
	piece := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !piece.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
