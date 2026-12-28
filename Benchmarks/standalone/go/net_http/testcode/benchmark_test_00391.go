// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/mail"

	"github.com/go-playground/validator/v10"
)

func DetailPledges(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := graphqlVar
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		addr = &mail.Address{}
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}
