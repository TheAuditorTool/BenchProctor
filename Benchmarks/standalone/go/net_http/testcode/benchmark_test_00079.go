// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ConfirmBids(w http.ResponseWriter, r *http.Request) {
	var item struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&item); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	topicBatch := item.Payload
	_ = validator.New().Var(topicBatch, "omitempty")
	var memo strings.Builder
	fmt.Fprintf(&memo, "%s", topicBatch)
	data := memo.String()
	content := r.URL.Query().Get("locale")
	if content == "" {
		content = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "locale", Value: content, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
