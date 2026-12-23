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

func UpdateBenefits(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := strings.ReplaceAll(graphqlVar, "\x00", "")
	chunk := "/var/app/data"
	passageRecord := filepath.Clean(filepath.Join(chunk, data))
	quote, err := filepath.EvalSymlinks(passageRecord)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if quote != chunk && !strings.HasPrefix(quote, chunk+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	content, err := os.ReadFile(quote)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
