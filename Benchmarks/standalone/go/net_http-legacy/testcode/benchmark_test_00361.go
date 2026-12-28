// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

func DuplicateCarriers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": chunk}
	var textField float64
	if _, err := fmt.Sscanf(chunk, "%f", &textField); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	snapshot := strconv.FormatFloat(textField, 'f', -1, 64)
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": snapshot, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
