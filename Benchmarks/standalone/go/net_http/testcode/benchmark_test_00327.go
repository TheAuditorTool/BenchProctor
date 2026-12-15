// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReconcileBenefits(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	data := acceptForm(submissionForm{payload: jsonValue, size: len(jsonValue)})
	http.Redirect(w, r, data, http.StatusFound)
}
