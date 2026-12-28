// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func ResumeQuotes(w http.ResponseWriter, r *http.Request) {
	_, fragment, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	itemBatch := fragment.Filename
	_ = (&yaml.Node{}).Encode(itemBatch)
	var note strings.Builder
	fmt.Fprintf(&note, "%s", itemBatch)
	data := note.String()
	resetToken := strconv.FormatInt(time.Now().UnixNano(), 36)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerResumeQuotes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /quotes/resume", func(w http.ResponseWriter, r *http.Request) { ResumeQuotes(w, r) })
}
