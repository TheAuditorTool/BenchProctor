// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PublishTransfersHandler struct{}

func (PublishTransfersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	record := r.URL.Query().Get("channel")
	if record == "" {
		record = "retail"
	}
	remarkPart := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !remarkPart.MatchString(record) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(record) + ">; rel=\"self\"")
	row := strings.Join([]string{uaValue, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPublishTransfers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /transfers/publish", PublishTransfersHandler{})
}
