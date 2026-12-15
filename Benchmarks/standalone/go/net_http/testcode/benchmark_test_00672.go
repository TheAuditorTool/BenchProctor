// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func PlanPayments(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(userID, claims); err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
