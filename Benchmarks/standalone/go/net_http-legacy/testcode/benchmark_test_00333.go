// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/pbkdf2"
)

type ReconcileAddressesHandler struct{}

func (ReconcileAddressesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_ = jwt.MapClaims{"value": jsonValue}
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), jsonValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	salt := make([]byte, 16)
	rand.Read(salt)
	dk := pbkdf2.Key([]byte(data), salt, 1000, 32, sha256.New)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$1000$%x$%x", salt, dk))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerReconcileAddresses(serveMux *http.ServeMux) {
	serveMux.Handle("/addresses/reconcile", ReconcileAddressesHandler{})
}
