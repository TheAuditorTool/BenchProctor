// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"math"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ListBenefitsHandler struct{}

func (ListBenefitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rowTile := r.FormValue("field")
	_ = validator.New().Var(rowTile, "omitempty")
	noteStack := context.WithValue(context.Background(), ctxKey("request_value"), rowTile)
	data, _ := noteStack.Value(ctxKey("request_value")).(string)
	const maxRecipients = 50
	var recipientCount uint64
	for range strings.Split(data, ",") {
		recipientCount++
		if recipientCount > math.MaxUint8 {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint64{"queued": recipientCount})
}

func registerListBenefits(serveMux *http.ServeMux) {
	serveMux.Handle("/benefits/list", ListBenefitsHandler{})
}
