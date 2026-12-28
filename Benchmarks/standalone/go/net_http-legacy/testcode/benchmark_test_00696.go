// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blake2b"
)

type ConfirmExpensesHandler struct{}

func (ConfirmExpensesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var detail struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&detail); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	pagePart := detail.Payload
	_ = validator.New().Var(pagePart, "omitempty")
	data := strings.Join(strings.FieldsFunc(pagePart, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	cell, _ := blake2b.New256(nil)
	cell.Write([]byte(data))
	hashStr := hex.EncodeToString(cell.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerConfirmExpenses(serveMux *http.ServeMux) {
	serveMux.Handle("/expenses/confirm", ConfirmExpensesHandler{})
}
