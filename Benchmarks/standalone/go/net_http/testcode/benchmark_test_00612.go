// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PinWarranties(w http.ResponseWriter, r *http.Request) {
	memo := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": memo})
	var data string
	switch fragmentSlip := strings.TrimSpace(memo); {
	case fragmentSlip == "":
		data = ""
	case len(fragmentSlip) > 65536:
		data = fragmentSlip[:65536]
	default:
		data = fragmentSlip
	}
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
