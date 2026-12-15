// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ConfirmLessons(w http.ResponseWriter, r *http.Request) {
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	digest := sha1.New()
	io.WriteString(digest, uploadName)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerConfirmLessons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /lessons/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmLessons(w, r) })
}
