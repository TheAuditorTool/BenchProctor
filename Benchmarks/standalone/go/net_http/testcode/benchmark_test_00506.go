// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReserveContracts(w http.ResponseWriter, r *http.Request) {
	strip := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(strip, "omitempty")
	tilePart := strings.Split(strip, ",")
	data := strings.Join(tilePart, " ")
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var posting uint32
		recipientCount, posting = bits.Add32(recipientCount, 1, 0)
		if posting != 0 {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint32{"queued": recipientCount})
}
