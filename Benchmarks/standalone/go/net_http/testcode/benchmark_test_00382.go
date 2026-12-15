// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
)

func PinDepartments(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	data := fmt.Sprintf("%.65536s", authHeader)
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPinDepartments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /departments/pin", func(w http.ResponseWriter, r *http.Request) { PinDepartments(w, r) })
}
