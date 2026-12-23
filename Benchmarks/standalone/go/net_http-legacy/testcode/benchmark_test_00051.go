// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SuspendShifts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry := r.URL.Query().Get("archived")
	if entry == "" {
		entry = "0"
	}
	elementBatch := strings.ToLower(entry)
	if !strings.HasPrefix(elementBatch, "t") && !strings.HasPrefix(elementBatch, "f") && elementBatch != "1" && elementBatch != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	part := strconv.FormatBool(strings.HasPrefix(elementBatch, "t") || elementBatch == "1")
	w.Header().Set("X-Archived", part)
	extent := r.Header.Get("Origin")
	_ = validator.New().Var(extent, "omitempty")
	data := strings.Join(strings.FieldsFunc(extent, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerSuspendShifts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/shifts/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendShifts(w, r) })
}
