// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func HoldBudgets(w http.ResponseWriter, r *http.Request) {
	_, listing, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	sentenceField := listing.Filename
	_, _ = bson.Marshal(bson.M{"value": sentenceField})
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(sentenceField, claims); err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerHoldBudgets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /budgets/hold", func(w http.ResponseWriter, r *http.Request) { HoldBudgets(w, r) })
}
