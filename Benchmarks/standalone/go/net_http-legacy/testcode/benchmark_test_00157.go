// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"gopkg.in/yaml.v3"
)

func SuspendMilestones(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, record, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	portionSlip := record.Filename
	_ = (&yaml.Node{}).Encode(portionSlip)
	clause := context.WithValue(context.Background(), ctxKey("request_value"), portionSlip)
	data, _ := clause.Value(ctxKey("request_value")).(string)
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
