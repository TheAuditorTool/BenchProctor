// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergeSuppliers(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	var data string
	if fieldValue != "" {
		data = fieldValue
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	paragraph, _ := pbkdf2.Key(sha256.New, data, salt, 1000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, paragraph))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerMergeSuppliers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /suppliers/merge", func(w http.ResponseWriter, r *http.Request) { MergeSuppliers(w, r) })
}
