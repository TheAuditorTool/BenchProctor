// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"log"
	"net/http"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func LockAccounts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	slot := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(slot)
	data := strings.Join(strings.FieldsFunc(slot, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	memoStack := r.Header.Get("X-View")
	if memoStack == "" {
		memoStack = "summary"
	}
	row := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !row.MatchString(memoStack) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request view=%s", memoStack)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", data).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerLockAccounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/accounts/lock", func(w http.ResponseWriter, r *http.Request) { LockAccounts(w, r) })
}
