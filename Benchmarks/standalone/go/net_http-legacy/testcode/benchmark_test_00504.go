// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type TallyInvoicesHandler struct{}

func (TallyInvoicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(chunk)
	phraseUnit := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(phraseUnit, r) {
			return -1
		}
		return r
	}, chunk)
	portion := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", portion)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerTallyInvoices(serveMux *http.ServeMux) {
	serveMux.Handle("/invoices/tally", TallyInvoicesHandler{})
}
