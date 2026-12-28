// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func RestoreLessons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cellTile := detail.Value
	_ = validator.New().Var(cellTile, "omitempty")
	text, _ := hex.DecodeString(cellTile)
	data := string(text)
	memo := r.Header.Get("X-Theme")
	if memo == "" {
		memo = "classic"
	}
	summary := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !summary.MatchString(memo) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", memo)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreLessons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/lessons/restore", func(w http.ResponseWriter, r *http.Request) { RestoreLessons(w, r) })
}
