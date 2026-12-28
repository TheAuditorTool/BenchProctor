// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PriceEstimates(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	blockPage := caption.Value
	_ = validator.New().Var(blockPage, "omitempty")
	summary, _ := hex.DecodeString(blockPage)
	data := string(summary)
	block := r.Header.Get("X-Theme")
	if block == "" {
		block = "classic"
	}
	subject := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !subject.MatchString(block) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", block)
	clauseTile := strings.ToLower(data)
	if !strings.HasPrefix(clauseTile, "t") && !strings.HasPrefix(clauseTile, "f") && clauseTile != "1" && clauseTile != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	detail := strconv.FormatBool(strings.HasPrefix(clauseTile, "t") || clauseTile == "1")
	fmt.Fprintln(os.Stderr, "user action: "+detail)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPriceEstimates(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/estimates/price", func(w http.ResponseWriter, r *http.Request) { PriceEstimates(w, r) })
}
