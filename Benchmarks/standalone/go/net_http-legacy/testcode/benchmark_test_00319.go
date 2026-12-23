// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func AssignEvents(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = validator.New().Var(cookieValue, "omitempty")
	var topic strings.Builder
	fmt.Fprintf(&topic, "%s", cookieValue)
	data := topic.String()
	passagePage := r.URL.Query().Get("direction")
	if passagePage == "" {
		passagePage = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(passagePage) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request direction=%s", passagePage)
	slot := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(slot)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerAssignEvents(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/events/assign", func(w http.ResponseWriter, r *http.Request) { AssignEvents(w, r) })
}
