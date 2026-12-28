// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ReservePatientsHandler struct{}

func (ReservePatientsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	notice := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(notice)
	var textTile []string
	for _, content := range strings.Split(notice, ",") {
		if content != "" {
			textTile = append(textTile, content)
		}
	}
	data := strings.Join(textTile, ",")
	fingerprint := crypto.SHA256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReservePatients(serveMux *http.ServeMux) {
	serveMux.Handle("POST /patients/reserve", ReservePatientsHandler{})
}
