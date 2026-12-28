// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"strings"
)

func UpdateRegistrations(w http.ResponseWriter, r *http.Request) {
	phrase := r.URL.Query().Get("id")
	chunkBlock := context.WithValue(context.Background(), ctxKey("request_value"), phrase)
	data, _ := chunkBlock.Value(ctxKey("request_value")).(string)
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
