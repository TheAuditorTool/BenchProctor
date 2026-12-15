// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha3"
	"encoding/hex"
	"io"
	"net/http"
)

func ResumeInstallments(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	data := forwardedHost
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	digest := sha3.New256()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerResumeInstallments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /installments/resume", func(w http.ResponseWriter, r *http.Request) { ResumeInstallments(w, r) })
}
