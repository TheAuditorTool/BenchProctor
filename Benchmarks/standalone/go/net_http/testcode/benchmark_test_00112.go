// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type LockCustomersHandler struct{}

func (LockCustomersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	data := acceptForm(submissionForm{payload: nestedValue, size: len(nestedValue)})
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerLockCustomers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /customers/lock", LockCustomersHandler{})
}
