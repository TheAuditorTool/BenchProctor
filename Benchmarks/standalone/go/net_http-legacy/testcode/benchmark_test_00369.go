// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type TransferCarriersHandler struct{}

func (TransferCarriersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var card struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&card)
	headingSheet := card.Variables["input"]
	_ = validator.New().Var(headingSheet, "omitempty")
	data, err := strconv.Unquote(headingSheet)
	if err != nil {
		data = headingSheet
	}
	strip := r.URL.Query().Get("order")
	if strip == "" {
		strip = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(strip) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?order=" + url.QueryEscape(strip) + ">; rel=\"self\"")
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTransferCarriers(serveMux *http.ServeMux) {
	serveMux.Handle("/carriers/transfer", TransferCarriersHandler{})
}
