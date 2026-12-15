// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

func ListWorkorders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": userID}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(userID)
	data := draftBuf.String()
	processed := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", processed))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListWorkorders(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/workorders/list", func(w http.ResponseWriter, r *http.Request) { ListWorkorders(w, r) })
}
