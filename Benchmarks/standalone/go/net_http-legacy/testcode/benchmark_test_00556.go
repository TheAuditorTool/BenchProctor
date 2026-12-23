// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

type SplitInstallmentsHandler struct{}

func (SplitInstallmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	remark := reqBody.Payload
	_ = jwt.MapClaims{"value": remark}
	var postingRecord bytes.Buffer
	postingRecord.WriteString(remark)
	data := postingRecord.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitInstallments(serveMux *http.ServeMux) {
	serveMux.Handle("/installments/split", SplitInstallmentsHandler{})
}
