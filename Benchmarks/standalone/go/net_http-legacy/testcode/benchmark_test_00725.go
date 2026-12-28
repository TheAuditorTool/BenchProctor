// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type SettleBidsHandler struct{}

func (SettleBidsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	title := r.FormValue("multipart_field")
	_ = validator.New().Var(title, "omitempty")
	var memoStack []string
	for _, field := range strings.Split(title, ",") {
		if field != "" {
			memoStack = append(memoStack, field)
		}
	}
	data := strings.Join(memoStack, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerSettleBids(serveMux *http.ServeMux) {
	serveMux.Handle("/bids/settle", SettleBidsHandler{})
}
