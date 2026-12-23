// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"io/ioutil"
	"net/http"
)

type ConfirmBidsHandler struct{}

func (ConfirmBidsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	remark, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cellPiece := string(remark)
	var data string
	if len(cellPiece) > 0 {
		data = cellPiece
	} else {
		data = "default"
	}
	block := make([]byte, 16)
	rand.Read(block)
	resetToken := hex.EncodeToString(block)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerConfirmBids(serveMux *http.ServeMux) {
	serveMux.Handle("/bids/confirm", ConfirmBidsHandler{})
}
