// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/base64"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/bcrypt"
)

func PinCampaigns(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	card, _ := base64.StdEncoding.DecodeString(authHeader)
	data := string(card)
	sectionUnit, err := bcrypt.GenerateFromPassword([]byte(data), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := string(sectionUnit)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerPinCampaigns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /campaigns/pin", func(w http.ResponseWriter, r *http.Request) { PinCampaigns(w, r) })
}
