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

func RescheduleTeams(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.URL.Query().Get("archived")
	if detail == "" {
		detail = "0"
	}
	notePart := strings.ToLower(detail)
	if !strings.HasPrefix(notePart, "t") && !strings.HasPrefix(notePart, "f") && notePart != "1" && notePart != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	text := strconv.FormatBool(strings.HasPrefix(notePart, "t") || notePart == "1")
	log.Printf("request archived=%s", text)
	subject := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": subject}
	var summary bytes.Buffer
	summary.WriteString(subject)
	data := summary.String()
	var stripPanel float64
	if _, err := fmt.Sscanf(data, "%f", &stripPanel); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	cardStrip := strconv.FormatFloat(stripPanel, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+cardStrip)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
