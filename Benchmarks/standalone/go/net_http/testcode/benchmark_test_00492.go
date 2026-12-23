// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SubmitRosters(w http.ResponseWriter, r *http.Request) {
	_, portion, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	blockRecord := portion.Filename
	_, _ = bson.Marshal(bson.M{"value": blockRecord})
	notice := context.WithValue(context.Background(), ctxKey("request_value"), blockRecord)
	data, _ := notice.Value(ctxKey("request_value")).(string)
	slot := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", slot))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
