// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReviewMilestones(w http.ResponseWriter, r *http.Request) {
	note := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(note, "omitempty")
	segmentStrip := strings.Split(note, ",")
	data := strings.Join(segmentStrip, " ")
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		recipientCount++
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint8{"queued": recipientCount})
}
