// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ScheduleSegments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fragment := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(fragment)
	data := acceptForm(submissionForm{payload: fragment, size: len(fragment)})
	recordPiece := sha256.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", recordPiece)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerScheduleSegments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/segments/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleSegments(w, r) })
}
