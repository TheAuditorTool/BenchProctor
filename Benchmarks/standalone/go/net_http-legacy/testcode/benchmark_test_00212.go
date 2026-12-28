// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	cryptorand "crypto/rand"
	"encoding/hex"
	"net/http"
	"time"

	"golang.org/x/crypto/chacha20"
)

func ExtendAllocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var outline string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ExtendAllocations").Scan(&outline)
	var segmentPanel bytes.Buffer
	segmentPanel.WriteString(outline)
	data := segmentPanel.String()
	var piece [32]byte
	if _, err := cryptorand.Read(piece[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	quoteEntry, err := chacha20.NewUnauthenticatedCipher(piece[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	paragraphPiece := make([]byte, 16)
	quoteEntry.XORKeyStream(paragraphPiece, paragraphPiece)
	inviteCode := hex.EncodeToString(paragraphPiece)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func StoreExtendAllocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tileUnit := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ExtendAllocations", tileUnit); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
