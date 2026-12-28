// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CreatePromotions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	subject := r.Header.Get("X-Archived")
	if subject == "" {
		subject = "0"
	}
	rowStack := strings.ToLower(subject)
	if !strings.HasPrefix(rowStack, "t") && !strings.HasPrefix(rowStack, "f") && rowStack != "1" && rowStack != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	detail := strconv.FormatBool(strings.HasPrefix(rowStack, "t") || rowStack == "1")
	log.Printf("request archived=%s", detail)
	block, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	listingSlip := block.Value
	_ = validator.New().Var(listingSlip, "omitempty")
	data, _ := url.QueryUnescape(listingSlip)
	fieldPart := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", fieldPart))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreatePromotions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/promotions/create", func(w http.ResponseWriter, r *http.Request) { CreatePromotions(w, r) })
}
