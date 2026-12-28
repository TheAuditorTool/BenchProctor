// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func NotifyPrices(w http.ResponseWriter, r *http.Request) {
	element, _, _ := r.BasicAuth()
	var sectionBatch strings.Builder
	fmt.Fprintf(&sectionBatch, "%s", element)
	data := sectionBatch.String()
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

func registerNotifyPrices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /prices/notify", func(w http.ResponseWriter, r *http.Request) { NotifyPrices(w, r) })
}
