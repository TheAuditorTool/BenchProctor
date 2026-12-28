// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func TransferPrograms(w http.ResponseWriter, r *http.Request) {
	card := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(card)
	var captionRecord []string
	for _, text := range strings.Split(card, ",") {
		if text != "" {
			captionRecord = append(captionRecord, text)
		}
	}
	data := strings.Join(captionRecord, ",")
	rows, err := DB.Query("SELECT * FROM users WHERE id = $1", data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
