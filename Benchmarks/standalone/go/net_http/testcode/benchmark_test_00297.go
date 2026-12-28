// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"time"
)

type TransferProjectsHandler struct{}

func (TransferProjectsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fragment := r.Header.Get("User-Agent")
	var excerptTile bytes.Buffer
	excerptTile.WriteString(fragment)
	data := excerptTile.String()
	tile, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer tile.Close()
	noticePiece := make([]byte, 16)
	if _, err := io.ReadFull(tile, noticePiece); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	resetToken := hex.EncodeToString(noticePiece)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerTransferProjects(serveMux *http.ServeMux) {
	serveMux.Handle("POST /projects/transfer", TransferProjectsHandler{})
}
