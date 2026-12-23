// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"net/http"
	texttemplate "text/template"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/yuin/goldmark"
)

type ShowCartsHandler struct{}

func (ShowCartsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	var card bytes.Buffer
	if err := goldmark.New().Convert([]byte(signoff), &card); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	signoffProcessed := card.String()
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, userID); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerShowCarts(serveMux *http.ServeMux) {
	serveMux.Handle("/carts/show", ShowCartsHandler{})
}
