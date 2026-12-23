// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"net/http"
	"regexp"
	texttemplate "text/template"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/yuin/goldmark"
)

func CancelDeliveries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": userID}
	signoff := r.Header.Get("X-Signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	var listing bytes.Buffer
	if err := goldmark.New().Convert([]byte(signoff), &listing); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	signoffProcessed := listing.String()
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	outlineEntry := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !outlineEntry.MatchString(userID) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, userID); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
