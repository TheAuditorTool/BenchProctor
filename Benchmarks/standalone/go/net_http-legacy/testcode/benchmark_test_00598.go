// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func CreateRentals(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.URL.Query().Get("archived")
	if caption == "" {
		caption = "0"
	}
	quotePanel := strings.ToLower(caption)
	if !strings.HasPrefix(quotePanel, "t") && !strings.HasPrefix(quotePanel, "f") && quotePanel != "1" && quotePanel != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	summary := strconv.FormatBool(strings.HasPrefix(quotePanel, "t") || quotePanel == "1")
	log.Printf("request archived=%s", summary)
	memo := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": memo}
	var text bytes.Buffer
	text.WriteString(memo)
	data := text.String()
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateRentals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/rentals/create", func(w http.ResponseWriter, r *http.Request) { CreateRentals(w, r) })
}
