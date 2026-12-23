// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReopenTimesheets(w http.ResponseWriter, r *http.Request) {
	var portion struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&portion)
	fieldEntry := portion.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": fieldEntry})
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", fieldEntry))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
