// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"
)

func UnlockDepartments(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	data, _ := strings.CutPrefix(authHeader, "\ufeff")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerUnlockDepartments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /departments/unlock", func(w http.ResponseWriter, r *http.Request) { UnlockDepartments(w, r) })
}
