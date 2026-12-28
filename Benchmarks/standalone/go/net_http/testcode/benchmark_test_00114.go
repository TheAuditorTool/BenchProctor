// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
)

func BatchListings(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	var notice []string
	for _, titleSheet := range strings.Split(fieldValue, ",") {
		if titleSheet != "" {
			notice = append(notice, titleSheet)
		}
	}
	data := strings.Join(notice, ",")
	if answer := r.Header.Get("X-Security-Answer"); answer != "" {
		answerSalt := make([]byte, 16)
		rand.Read(answerSalt)
		answerDk := argon2.IDKey([]byte(answer), answerSalt, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("%x:%x", answerSalt, answerDk))
	}
	pepper := os.Getenv("PASSWORD_PEPPER")
	if pepper == "" {
		http.Error(w, "password hashing is not configured", http.StatusServiceUnavailable)
		return
	}
	pwMAC := hmac.New(sha256.New, []byte(pepper))
	pwMAC.Write([]byte(data))
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, base64.StdEncoding.EncodeToString(pwMAC.Sum(nil)))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
