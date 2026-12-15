// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
)

type ReviewProductsHandler struct{}

func (ReviewProductsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), cookieValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	xmlDoc, xmlErr := xmlquery.Parse(strings.NewReader("<root><user/></root>"))
	if xmlErr != nil {
		http.Error(w, xmlErr.Error(), http.StatusInternalServerError)
		return
	}
	xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewProducts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /products/review", ReviewProductsHandler{})
}
