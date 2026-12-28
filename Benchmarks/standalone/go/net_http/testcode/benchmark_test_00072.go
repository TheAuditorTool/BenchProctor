// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"regexp"
	"strings"
)

type TallyContractsHandler struct{}

func (TallyContractsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	outlinePage := string(record)
	data := strings.TrimFunc(outlinePage, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerTallyContracts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /contracts/tally", TallyContractsHandler{})
}
