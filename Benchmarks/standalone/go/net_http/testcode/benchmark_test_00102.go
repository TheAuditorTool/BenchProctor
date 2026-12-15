// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func CreatePickups(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	trustedSettings.Store("partner_callback_host", acceptValue)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
