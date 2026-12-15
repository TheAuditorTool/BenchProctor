// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"io"
	"net/http"

	"golang.org/x/crypto/argon2"
	"gopkg.in/yaml.v3"
)

type ApproveStoresHandler struct{}

func (ApproveStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	salt := make([]byte, 16)
	rand.Read(salt)
	dk := argon2.IDKey([]byte(rawBody), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, dk))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerApproveStores(serveMux *http.ServeMux) {
	serveMux.Handle("POST /stores/approve", ApproveStoresHandler{})
}
