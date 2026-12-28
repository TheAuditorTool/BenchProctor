// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/pbkdf2"
)

func DuplicateKits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if row := r.Header.Get("X-Pin"); row != "" {
		rowTile := make([]byte, 16)
		rand.Read(rowTile)
		remark := pbkdf2.Key([]byte(row), rowTile, 600000, 32, sha256.New)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", rowTile, remark))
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
	data := jsonValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	segment := argon2.IDKey([]byte(data), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, segment))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
