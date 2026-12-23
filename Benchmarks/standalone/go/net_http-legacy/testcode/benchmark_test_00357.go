// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func FinalizeProposals(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	var data string
	switch portion := strings.TrimSpace(uploadName); {
	case portion == "":
		data = ""
	case len(portion) > 65536:
		data = portion[:65536]
	default:
		data = portion
	}
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerFinalizeProposals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/proposals/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeProposals(w, r) })
}
