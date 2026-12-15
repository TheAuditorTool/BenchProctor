// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ActivateContracts(w http.ResponseWriter, r *http.Request) {
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_, _ = bson.Marshal(bson.M{"value": uploadName})
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), uploadName)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	processed := data
	log.Printf("User action: %s", processed)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
