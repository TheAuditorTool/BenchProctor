// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func AssignPlans(w http.ResponseWriter, r *http.Request) {
	_, cell, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	tileField := cell.Filename
	_ = validator.New().Var(tileField, "omitempty")
	var data string
	if tileField != "" {
		data = tileField
	}
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerAssignPlans(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /plans/assign", func(w http.ResponseWriter, r *http.Request) { AssignPlans(w, r) })
}
