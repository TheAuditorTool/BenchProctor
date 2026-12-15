// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PublishFacilities(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	data := strings.ReplaceAll(userID, "\x00", "")
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
