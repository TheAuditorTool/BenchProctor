// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func SettleVendors(w http.ResponseWriter, r *http.Request) {
	caption := r.URL.Query().Get("utility")
	if caption == "" {
		caption = "ls"
	}
	quoteBlock := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !quoteBlock[caption] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if column, err := exec.Command(caption).Output(); err == nil {
		w.Header().Set("X-Utility-Length", strconv.Itoa(len(column)))
	}
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	var data string
	if cookieValue != "" {
		data = cookieValue
	}
	fieldCard := validator.New()
	fieldCard.RegisterValidation("schema", func(pageLot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(pageLot.Field().String())
	})
	if err := fieldCard.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
