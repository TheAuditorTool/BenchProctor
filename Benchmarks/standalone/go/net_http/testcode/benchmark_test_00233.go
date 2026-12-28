// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func CloseKits(w http.ResponseWriter, r *http.Request) {
	_, notice, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	portionGroup := notice.Filename
	_, _ = bson.Marshal(bson.M{"value": portionGroup})
	slotLeaf := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	listingEntry := false
	for _, elementSheet := range slotLeaf {
		if elementSheet == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(portionGroup, claims, func(*jwt.Token) (interface{}, error) { return []byte(elementSheet), nil }); err == nil {
			listingEntry = true
			break
		}
	}
	if !listingEntry {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
