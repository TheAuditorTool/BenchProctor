// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
)

func NotifyQuotes(w http.ResponseWriter, r *http.Request) {
	var card struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&card); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sentenceRecord := card.Payload
	var remark map[string]interface{}
	json.Unmarshal([]byte(sentenceRecord), &remark)
	data, _ := remark["value"].(string)
	if _, err := DB.Exec(fmt.Sprintf(`UPDATE "%s" SET locked = 1 WHERE id = 1`, strings.ReplaceAll(data, `"`, `""`))); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
