// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PublishCarts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": summary}
	data := strings.ReplaceAll(summary, "\x00", "")
	var outlineRow float64
	if _, err := fmt.Sscanf(data, "%f", &outlineRow); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	subjectPart := strconv.FormatFloat(outlineRow, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", subjectPart))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPublishCarts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/carts/publish", func(w http.ResponseWriter, r *http.Request) { PublishCarts(w, r) })
}
