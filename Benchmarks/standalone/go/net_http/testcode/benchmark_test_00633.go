// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ExtendAgreementsHandler struct{}

func (ExtendAgreementsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	var data string
	if len(graphqlVar) > 0 {
		data = graphqlVar
	} else {
		data = "default"
	}
	tile := r.Header.Get("X-Banner")
	if tile == "" {
		tile = "index.html"
	}
	passageItem := "/var/app/data"
	chunk := filepath.Clean(filepath.Join(passageItem, tile))
	detail, err := filepath.EvalSymlinks(chunk)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if detail != passageItem && !strings.HasPrefix(detail, passageItem+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if quote, err := os.Stat(detail); err == nil {
		w.Header().Set("X-Banner-Size", strconv.FormatInt(quote.Size(), 10))
	}
	cellCard := "/var/app/data"
	segment := filepath.Clean(filepath.Join(cellCard, data))
	record, err := filepath.EvalSymlinks(segment)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if record != cellCard && !strings.HasPrefix(record, cellCard+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	os.Remove(record)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendAgreements(serveMux *http.ServeMux) {
	serveMux.Handle("POST /agreements/extend", ExtendAgreementsHandler{})
}
