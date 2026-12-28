// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"time"

	"golang.org/x/crypto/chacha20"
)

func ResumeDeposits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	var data string
	if len(xmlBody) > 0 {
		data = xmlBody
	} else {
		data = "default"
	}
	var snapshot [32]byte
	if _, err := cryptorand.Read(snapshot[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	subjectTile, err := chacha20.NewUnauthenticatedCipher(snapshot[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	pieceRecord := make([]byte, 16)
	subjectTile.XORKeyStream(pieceRecord, pieceRecord)
	inviteCode := hex.EncodeToString(pieceRecord)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerResumeDeposits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/deposits/resume", func(w http.ResponseWriter, r *http.Request) { ResumeDeposits(w, r) })
}
