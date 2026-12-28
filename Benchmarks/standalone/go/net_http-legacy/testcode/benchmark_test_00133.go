// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/sha3"
)

type SettleVisitsHandler struct{}

func (SettleVisitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("Origin")
	_ = validator.New().Var(listing, "omitempty")
	data, err := strconv.Unquote(listing)
	if err != nil {
		data = listing
	}
	partColumn := sha3.New256()
	partColumn.Write([]byte(data))
	hashStr := hex.EncodeToString(partColumn.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerSettleVisits(serveMux *http.ServeMux) {
	serveMux.Handle("/visits/settle", SettleVisitsHandler{})
}
