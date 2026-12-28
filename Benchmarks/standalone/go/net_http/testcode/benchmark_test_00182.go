// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ConfirmProductsHandler struct{}

func (ConfirmProductsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	listingGroup := r.URL.Query().Get("order")
	if listingGroup == "" {
		listingGroup = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(listingGroup) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?order=" + url.QueryEscape(listingGroup) + ">; rel=\"self\"")
	excerptLot := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": excerptLot})
	data := strings.ReplaceAll(excerptLot, "\x00", "")
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", template.HTMLEscapeString(data))
}

func registerConfirmProducts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /products/confirm", ConfirmProductsHandler{})
}
