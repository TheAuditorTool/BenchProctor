// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PriceCollectionsHandler struct{}

func (PriceCollectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := strings.ReplaceAll(graphqlVar, "\x00", "")
	quote := filepath.Clean(data)
	content, err := os.ReadFile("/var/app/data/" + quote)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerPriceCollections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /collections/price", PriceCollectionsHandler{})
}
