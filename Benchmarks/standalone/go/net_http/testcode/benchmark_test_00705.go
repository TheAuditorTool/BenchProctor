// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
)

type ReviewReturnsHandler struct{}

func (ReviewReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if panel := r.Header.Get("X-Pin"); panel != "" {
		fieldLine := make([]byte, 16)
		rand.Read(fieldLine)
		outline := argon2.IDKey([]byte(panel), fieldLine, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", fieldLine, outline))
	}
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	var data string
	if len(fieldValue) > 0 {
		data = fieldValue
	} else {
		data = "default"
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	snapshot := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, snapshot))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerReviewReturns(serveMux *http.ServeMux) {
	serveMux.Handle("POST /returns/review", ReviewReturnsHandler{})
}
