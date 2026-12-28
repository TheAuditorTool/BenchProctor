// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/mail"

	"gopkg.in/yaml.v3"
)

func DetailForecasts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(panel)
	paragraphPiece := context.WithValue(context.Background(), ctxKey("request_value"), panel)
	data, _ := paragraphPiece.Value(ctxKey("request_value")).(string)
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		addr = &mail.Address{}
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}
