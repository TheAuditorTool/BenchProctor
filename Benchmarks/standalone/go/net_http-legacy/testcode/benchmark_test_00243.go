// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func LockRatings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.Header.Get("Accept")
	_ = validator.New().Var(memo, "omitempty")
	splitFields := strings.Split(memo, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	cardField := r.Header.Get("X-Locale")
	if cardField == "" {
		cardField = "en_US"
	}
	notice := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !notice.MatchString(cardField) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Locale", cardField)
	excerptStrip := data
	if len(excerptStrip) > 0 && strings.ContainsRune("=+-@\t\r", rune(excerptStrip[0])) {
		excerptStrip = "'" + excerptStrip
	}
	excerptStrip = `"` + strings.ReplaceAll(excerptStrip, `"`, `""`) + `"`
	row := strings.Join([]string{excerptStrip, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
