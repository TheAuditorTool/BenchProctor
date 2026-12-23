// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

type ReconcileContactsHandler struct{}

func (ReconcileContactsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	_, cell, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	sectionBatch := cell.Filename
	_ = validator.New().Var(sectionBatch, "omitempty")
	var data string
	if sectionBatch != "" {
		data = sectionBatch
	}
	block := sha256.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", block)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReconcileContacts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /contacts/reconcile", ReconcileContactsHandler{})
}
