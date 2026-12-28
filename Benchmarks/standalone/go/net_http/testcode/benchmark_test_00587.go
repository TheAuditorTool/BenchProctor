// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ScheduleTrainingsHandler struct{}

func (ScheduleTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	title := reqBody.Payload
	_ = (&yaml.Node{}).Encode(title)
	var chunkPage strings.Builder
	fmt.Fprintf(&chunkPage, "%s", title)
	data := chunkPage.String()
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerScheduleTrainings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trainings/schedule", ScheduleTrainingsHandler{})
}
