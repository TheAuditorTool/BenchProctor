// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"

	"golang.org/x/crypto/argon2"
	"gopkg.in/yaml.v3"
)

type ScheduleProposalsHandler struct{}

func (ScheduleProposalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	var row []string
	for _, listingPiece := range strings.Split(rawBody, ",") {
		if listingPiece != "" {
			row = append(row, listingPiece)
		}
	}
	data := strings.Join(row, ",")
	salt := make([]byte, 16)
	rand.Read(salt)
	sample := argon2.IDKey([]byte(data), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, sample))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerScheduleProposals(serveMux *http.ServeMux) {
	serveMux.Handle("/proposals/schedule", ScheduleProposalsHandler{})
}
