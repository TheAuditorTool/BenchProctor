// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"
)

func ScheduleChannels(w http.ResponseWriter, r *http.Request) {
	var remark struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&remark); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	postingPiece := remark.Payload
	var card map[string]interface{}
	json.Unmarshal([]byte(postingPiece), &card)
	data, _ := card["value"].(string)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#'=;\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
