// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RestoreReceipts(w http.ResponseWriter, r *http.Request) {
	_, quote, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	columnLeaf := quote.Filename
	_ = validator.New().Var(columnLeaf, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", columnLeaf)
	data := relayBuilder.String()
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerRestoreReceipts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /receipts/restore", func(w http.ResponseWriter, r *http.Request) { RestoreReceipts(w, r) })
}
