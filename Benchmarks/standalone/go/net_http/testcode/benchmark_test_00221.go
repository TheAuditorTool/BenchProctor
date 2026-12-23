// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"io"
	"net/http"
	"strings"

	"golang.org/x/crypto/argon2"
	"gopkg.in/yaml.v3"
)

func NotifyVendors(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	draft := strings.Split(rawBody, ",")
	for i, slotUnit := range draft {
		draft[i] = strings.TrimSpace(slotUnit)
	}
	data := strings.Join(draft, ",")
	salt := make([]byte, 16)
	rand.Read(salt)
	outline := argon2.IDKey([]byte(data), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, outline))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
