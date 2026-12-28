// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
)

type PlanRewardsHandler struct{}

func (PlanRewardsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	var data string
	switch trimmed := strings.TrimSpace(multipartValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	note := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", note))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPlanRewards(serveMux *http.ServeMux) {
	serveMux.Handle("POST /rewards/plan", PlanRewardsHandler{})
}
