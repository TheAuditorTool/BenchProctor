// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func LockClaims(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/claims/lock/")
	_ = (&yaml.Node{}).Encode(pathValue)
	splitFields := strings.Split(pathValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	fmt.Fprintln(os.Stderr, "user action: "+processed)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerLockClaims(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/claims/lock/", func(w http.ResponseWriter, r *http.Request) { LockClaims(w, r) })
}
