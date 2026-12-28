// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func TrackInstallments(w http.ResponseWriter, r *http.Request) {
	row, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	rowLine := row.Value
	_ = (&yaml.Node{}).Encode(rowLine)
	data := acceptForm(submissionForm{payload: rowLine, size: len(rowLine)})
	var note float64
	if _, err := fmt.Sscanf(data, "%f", &note); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	segmentBlock := strconv.FormatFloat(note, 'f', -1, 64)
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", segmentBlock, sessionCookie.Value)
	}
}
