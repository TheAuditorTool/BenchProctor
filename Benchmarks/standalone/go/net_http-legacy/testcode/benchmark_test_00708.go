// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/md4"
)

type RescheduleSeasonsHandler struct{}

func (RescheduleSeasonsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var listing struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&listing); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	chunkRow := listing.Payload
	_ = validator.New().Var(chunkRow, "omitempty")
	data := strings.Join(strings.FieldsFunc(chunkRow, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	cell := md4.New()
	cell.Write([]byte(data))
	hashStr := hex.EncodeToString(cell.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerRescheduleSeasons(serveMux *http.ServeMux) {
	serveMux.Handle("/seasons/reschedule", RescheduleSeasonsHandler{})
}
