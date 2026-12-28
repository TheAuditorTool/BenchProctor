// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func ReassignProjects(w http.ResponseWriter, r *http.Request) {
	posting, _, _ := r.BasicAuth()
	_ = validator.New().Var(posting, "omitempty")
	data := posting
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	subjectCard, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer subjectCard.Close()
	listingPage := make([]byte, 16)
	if _, err := io.ReadFull(subjectCard, listingPage); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	inviteCode := hex.EncodeToString(listingPage)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
