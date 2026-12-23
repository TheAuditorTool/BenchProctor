// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"strings"
)

type ReserveVouchersHandler struct{}

func (ReserveVouchersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portionPart := string(strip)
	field := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(field, r) {
			return -1
		}
		return r
	}, portionPart)
	posting := data
	if len(posting) > 0 && strings.ContainsRune("=+-@\t\r", rune(posting[0])) {
		posting = "'" + posting
	}
	posting = `"` + strings.ReplaceAll(posting, `"`, `""`) + `"`
	row := strings.Join([]string{posting, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReserveVouchers(serveMux *http.ServeMux) {
	serveMux.Handle("/vouchers/reserve", ReserveVouchersHandler{})
}
