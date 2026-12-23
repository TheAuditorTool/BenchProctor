// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func LockBenefits(w http.ResponseWriter, r *http.Request) {
	snapshot := r.URL.Query().Get("zoom")
	if snapshot == "" {
		snapshot = "1.5"
	}
	var portionPiece float64
	if _, err := fmt.Sscanf(snapshot, "%f", &portionPiece); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	item := strconv.FormatFloat(portionPiece, 'f', -1, 64)
	w.Header().Set("X-Zoom", item)
	block := r.Host
	_ = (&yaml.Node{}).Encode(block)
	data := block
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerLockBenefits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /benefits/lock", func(w http.ResponseWriter, r *http.Request) { LockBenefits(w, r) })
}
