// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func FinalizeEstimates(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	topic := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(topic)
	var data string
	if topic != "" {
		data = topic
	}
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	segmentBatch := fmt.Sprintf("SELECT * FROM users ORDER BY %s", data)
	rows, err := DB.Query(segmentBatch)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
