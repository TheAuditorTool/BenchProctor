// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReserveAccounts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.Header.Get("X-Archived")
	if detail == "" {
		detail = "0"
	}
	headingField := strings.ToLower(detail)
	if !strings.HasPrefix(headingField, "t") && !strings.HasPrefix(headingField, "f") && headingField != "1" && headingField != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	block := strconv.FormatBool(strings.HasPrefix(headingField, "t") || headingField == "1")
	log.Printf("request archived=%s", block)
	summary, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	subject := summary.Value
	_ = validator.New().Var(subject, "omitempty")
	data, _ := url.QueryUnescape(subject)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
