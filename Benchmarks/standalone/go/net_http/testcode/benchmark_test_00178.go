// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"

	"github.com/go-playground/validator/v10"
)

func ReassignAgreements(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	segment := filepath.Join("/var/app/data", filepath.Base(graphqlVar))
	os.Remove(segment)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
