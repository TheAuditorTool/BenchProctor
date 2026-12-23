// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RateChannels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	topic := strings.Split(uploadName, ",")
	data := strings.Join(topic, " ")
	fingerprint := crypto.SHA256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRateChannels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/channels/rate", func(w http.ResponseWriter, r *http.Request) { RateChannels(w, r) })
}
