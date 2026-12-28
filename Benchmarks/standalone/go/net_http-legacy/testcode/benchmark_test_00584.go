// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"

	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/bcrypt"
	"gopkg.in/yaml.v3"
)

func PrioritizeShifts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoveryHashedPw, err := bcrypt.GenerateFromPassword([]byte(recovery), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(recoveryHashedPw))
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	var row []string
	for _, panelBlock := range strings.Split(rawBody, ",") {
		if panelBlock != "" {
			row = append(row, panelBlock)
		}
	}
	data := strings.Join(row, ",")
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	sheet := argon2.IDKey([]byte(hex.EncodeToString(pwDigest.Sum(nil))), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, sheet))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
