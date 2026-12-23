// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SuspendBatches(w http.ResponseWriter, r *http.Request) {
	_, portion, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	sentenceRecord := portion.Filename
	_, _ = bson.Marshal(bson.M{"value": sentenceRecord})
	paragraph := context.WithValue(context.Background(), ctxKey("request_value"), sentenceRecord)
	data, _ := paragraph.Value(ctxKey("request_value")).(string)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
