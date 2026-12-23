// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"

	"github.com/go-playground/validator/v10"
)

type PinLocationsHandler struct{}

func (PinLocationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	segment := filepath.Clean(graphqlVar)
	os.Remove("/var/app/data/" + segment)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPinLocations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /locations/pin", PinLocationsHandler{})
}
