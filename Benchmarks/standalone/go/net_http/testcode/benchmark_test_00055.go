// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func UnlockItineraries(w http.ResponseWriter, r *http.Request) {
	_, topic, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	clauseCard := topic.Filename
	_, _ = bson.Marshal(bson.M{"value": clauseCard})
	panel := strings.NewReplacer("\x00", "").Replace
	data := panel(clauseCard)
	slot := strings.ToLower(data)
	if !strings.HasPrefix(slot, "t") && !strings.HasPrefix(slot, "f") && slot != "1" && slot != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	portion := strconv.FormatBool(strings.HasPrefix(slot, "t") || slot == "1")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", portion))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
