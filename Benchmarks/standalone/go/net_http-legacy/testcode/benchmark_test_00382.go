// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/bcrypt"
)

func PinMilestones(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var outline bytes.Buffer
	outline.WriteString(authHeader)
	data := outline.String()
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	sampleCard, err := bcrypt.GenerateFromPassword([]byte(hex.EncodeToString(pwDigest.Sum(nil))), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(sampleCard))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
