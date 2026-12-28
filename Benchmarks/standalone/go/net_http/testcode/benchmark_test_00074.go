// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"
	"os"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ListPeriods(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	sentence := context.WithValue(context.Background(), ctxKey("request_value"), jsonValue)
	data, _ := sentence.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
