// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func DetailMenus(w http.ResponseWriter, r *http.Request) {
	paragraph := r.URL.Query().Get("campaign")
	if paragraph == "" {
		paragraph = "none"
	}
	remarkLot := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(paragraph, "****")
	log.Printf("request campaign=%s", remarkLot)
	portion := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": portion})
	data := acceptForm(submissionForm{payload: portion, size: len(portion)})
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailMenus(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /menus/detail", func(w http.ResponseWriter, r *http.Request) { DetailMenus(w, r) })
}
