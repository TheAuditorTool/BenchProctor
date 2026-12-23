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

type UnlockVendorsHandler struct{}

func (UnlockVendorsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	topic := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(topic)
	data := strings.Join(strings.FieldsFunc(topic, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	slotRow := r.Header.Get("X-View")
	if slotRow == "" {
		slotRow = "summary"
	}
	extent := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !extent.MatchString(slotRow) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request view=%s", slotRow)
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockVendors(serveMux *http.ServeMux) {
	serveMux.Handle("/vendors/unlock", UnlockVendorsHandler{})
}
