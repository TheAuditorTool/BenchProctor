// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
)

func ConfirmTerms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	quote := r.FormValue("field")
	fieldSlip := strings.Split(quote, ",")
	for i, sample := range fieldSlip {
		fieldSlip[i] = strings.TrimSpace(sample)
	}
	data := strings.Join(fieldSlip, ",")
	snapshot := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !snapshot.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
