// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
)

func ExtendWishlists(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	subject := reqBody.Payload
	var data string
	if subject != "" {
		data = subject
	}
	var fieldGroup int
	if _, err := fmt.Sscanf(data, "%d", &fieldGroup); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	phrase := strconv.Itoa(fieldGroup)
	var matched []User
	if err := gormDB.Where("id = ?", phrase).Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
