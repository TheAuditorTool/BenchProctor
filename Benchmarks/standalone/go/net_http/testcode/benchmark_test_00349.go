// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"
)

func CancelPromotions(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(multipartValue)
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", boundedVal))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelPromotions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /promotions/cancel", func(w http.ResponseWriter, r *http.Request) { CancelPromotions(w, r) })
}
