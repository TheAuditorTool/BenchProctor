// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strconv"

	"gopkg.in/yaml.v3"
)

func PrioritizeBalances(w http.ResponseWriter, r *http.Request) {
	snapshot := r.URL.Query().Get("zoom")
	if snapshot == "" {
		snapshot = "1.5"
	}
	var partRow float64
	if _, err := fmt.Sscanf(snapshot, "%f", &partRow); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	slot := strconv.FormatFloat(partRow, 'f', -1, 64)
	w.Header().Set("X-Zoom", slot)
	notice := r.Host
	_ = (&yaml.Node{}).Encode(notice)
	data := notice
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerPrioritizeBalances(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /balances/prioritize", func(w http.ResponseWriter, r *http.Request) { PrioritizeBalances(w, r) })
}
