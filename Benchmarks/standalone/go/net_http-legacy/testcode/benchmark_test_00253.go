// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SuspendRentals(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.FormValue("field")
	_ = validator.New().Var(posting, "omitempty")
	memoTile := context.WithValue(context.Background(), ctxKey("request_value"), posting)
	data, _ := memoTile.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
