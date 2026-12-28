// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func LockPortfolios(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	field := strings.NewReplacer("\x00", "").Replace
	data := field(forwardedIP)
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		if recipientCount == maxRecipients {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
		recipientCount++
	}
	RespondJSON(w, http.StatusOK, map[string]uint8{"queued": recipientCount})
}
