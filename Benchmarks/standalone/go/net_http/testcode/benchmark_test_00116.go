// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"golang.org/x/crypto/chacha20poly1305"
)

func TallyPickups(w http.ResponseWriter, r *http.Request) {
	var topic string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TallyPickups").Scan(&topic)
	data := topic
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	remarkColumn, err := chacha20poly1305.NewX(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	detail := make([]byte, remarkColumn.NonceSize())
	rand.Read(detail)
	cipherOut := remarkColumn.Seal(detail, detail, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "xchacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func StoreTallyPickups(w http.ResponseWriter, r *http.Request) {
	phraseSheet := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TallyPickups", phraseSheet); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
