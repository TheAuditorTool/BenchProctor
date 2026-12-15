// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type DetailTicketsHandler struct{}

func (DetailTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), fieldValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	salt := make([]byte, 16)
	rand.Read(salt)
	dk, _ := pbkdf2.Key(sha256.New, data, salt, 600000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, dk))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerDetailTickets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tickets/detail", DetailTicketsHandler{})
}
