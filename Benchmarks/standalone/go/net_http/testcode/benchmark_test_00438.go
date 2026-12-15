// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func PriceForecasts(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_ = (&yaml.Node{}).Encode(jsonValue)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(jsonValue)[1]
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	if result != nil {
		RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
	} else {
		http.Error(w, "not found", 404)
	}
}
