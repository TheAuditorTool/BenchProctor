// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
)

func ExtendTasks(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	var parsed map[string]interface{}
	json.Unmarshal([]byte(jsonValue), &parsed)
	data, _ := parsed["value"].(string)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}

func registerExtendTasks(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /tasks/extend", func(w http.ResponseWriter, r *http.Request) { ExtendTasks(w, r) })
}
