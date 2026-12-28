// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func UnlockPrices(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	panel := strings.Split(fieldValue, ",")
	data := strings.Join(panel, " ")
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	excerptPart, _ := pbkdf2.Key(sha256.New, hex.EncodeToString(pwDigest.Sum(nil)), salt, 600000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, excerptPart))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
