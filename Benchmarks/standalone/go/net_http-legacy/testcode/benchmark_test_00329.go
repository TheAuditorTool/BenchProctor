// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"strings"

	"golang.org/x/crypto/sha3"
)

func RestoreTerms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := strings.TrimPrefix(r.URL.Path, "/terms/restore/")
	var cellLot strings.Builder
	fmt.Fprintf(&cellLot, "%s", listing)
	data := cellLot.String()
	digest := sha3.New256()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRestoreTerms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/terms/restore/", func(w http.ResponseWriter, r *http.Request) { RestoreTerms(w, r) })
}
