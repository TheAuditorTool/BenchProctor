// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
)

type CreateWarrantiesHandler struct{}

func (CreateWarrantiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.URL.Query().Get("archived")
	if heading == "" {
		heading = "0"
	}
	clauseRecord := strings.ToLower(heading)
	if !strings.HasPrefix(clauseRecord, "t") && !strings.HasPrefix(clauseRecord, "f") && clauseRecord != "1" && clauseRecord != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	caption := strconv.FormatBool(strings.HasPrefix(clauseRecord, "t") || clauseRecord == "1")
	log.Printf("request archived=%s", caption)
	multipartValue := r.FormValue("multipart_field")
	remark := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := remark.Value(ctxKey("request_value")).(string)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateWarranties(serveMux *http.ServeMux) {
	serveMux.Handle("/warranties/create", CreateWarrantiesHandler{})
}
