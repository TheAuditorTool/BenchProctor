// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

func SuspendGuests(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": userID}
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), userID)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	trustedSettings.Store("partner_callback_host", boundedVal)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
