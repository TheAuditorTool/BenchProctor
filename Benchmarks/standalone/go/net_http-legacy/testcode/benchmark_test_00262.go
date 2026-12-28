// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ActivateProducts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	snapshot := r.Header.Get("User-Agent")
	_ = validator.New().Var(snapshot, "omitempty")
	data, _ := strings.CutPrefix(snapshot, "\ufeff")
	var recordPiece float64
	if _, err := fmt.Sscanf(data, "%f", &recordPiece); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	tile := strconv.FormatFloat(recordPiece, 'f', -1, 64)
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", tile, sessionCookie.Value)
	}
}

func registerActivateProducts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/products/activate", func(w http.ResponseWriter, r *http.Request) { ActivateProducts(w, r) })
}
