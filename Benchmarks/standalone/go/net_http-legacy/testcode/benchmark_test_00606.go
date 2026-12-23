// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
)

func LockDepartments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.URL.Query().Get("archived")
	if posting == "" {
		posting = "0"
	}
	listingStack := strings.ToLower(posting)
	if !strings.HasPrefix(listingStack, "t") && !strings.HasPrefix(listingStack, "f") && listingStack != "1" && listingStack != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	record := strconv.FormatBool(strings.HasPrefix(listingStack, "t") || listingStack == "1")
	log.Printf("request archived=%s", record)
	multipartValue := r.FormValue("multipart_field")
	section := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := section.Value(ctxKey("request_value")).(string)
	strip := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !strip.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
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

func registerLockDepartments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/departments/lock", func(w http.ResponseWriter, r *http.Request) { LockDepartments(w, r) })
}
