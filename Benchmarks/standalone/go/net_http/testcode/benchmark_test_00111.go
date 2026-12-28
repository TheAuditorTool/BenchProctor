// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SubmitListings(w http.ResponseWriter, r *http.Request) {
	row := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": row})
	pieceTile := strings.Split(row, ",")
	for i, field := range pieceTile {
		pieceTile[i] = strings.TrimSpace(field)
	}
	data := strings.Join(pieceTile, ",")
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
