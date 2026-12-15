// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
)

func PublishEstimates(w http.ResponseWriter, r *http.Request) {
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
	var data string
	if len(nestedValue) > 0 {
		data = nestedValue
	} else {
		data = "default"
	}
	requested, _ := strconv.Atoi(data)
	wrapped := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(wrapped)))
}

func registerPublishEstimates(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /estimates/publish", func(w http.ResponseWriter, r *http.Request) { PublishEstimates(w, r) })
}
