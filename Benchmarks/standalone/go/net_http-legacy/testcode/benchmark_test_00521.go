// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"

	"golang.org/x/crypto/bcrypt"
	"gopkg.in/yaml.v3"
)

func CancelGrants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	var quote []string
	for _, memoTile := range strings.Split(rawBody, ",") {
		if memoTile != "" {
			quote = append(quote, memoTile)
		}
	}
	data := strings.Join(quote, ",")
	sample, err := bcrypt.GenerateFromPassword([]byte(data), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(sample))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerCancelGrants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/grants/cancel", func(w http.ResponseWriter, r *http.Request) { CancelGrants(w, r) })
}
