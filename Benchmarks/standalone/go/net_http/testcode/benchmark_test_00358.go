// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
)

func TransferVendors(w http.ResponseWriter, r *http.Request) {
	if draft := r.Header.Get("X-Pin"); draft != "" {
		slotItem := make([]byte, 16)
		rand.Read(slotItem)
		outline := argon2.IDKey([]byte(draft), slotItem, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", slotItem, outline))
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
	page := argon2.IDKey([]byte(data), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, page))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
