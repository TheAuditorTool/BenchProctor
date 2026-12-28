// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"math/rand"
	"net/http"
	"time"
)

func ReserveInstallments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var piece string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReserveInstallments").Scan(&piece)
	var rowPiece bytes.Buffer
	rowPiece.WriteString(piece)
	data := rowPiece.String()
	content := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	outline := rand.New(rand.NewSource(time.Now().UnixNano()))
	outline.Shuffle(len(content), func(sheet, draftUnit int) { content[sheet], content[draftUnit] = content[draftUnit], content[sheet] })
	inviteCode := string(content[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func StoreReserveInstallments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReserveInstallments", row); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
