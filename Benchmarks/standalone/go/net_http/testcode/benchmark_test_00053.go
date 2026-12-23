// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"io"
	"net/http"
	"os"
	"regexp"
)

type DetailDiscountsHandler struct{}

func (DetailDiscountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	topic := string(rawBytes)
	data := string(bytes.TrimSpace([]byte(topic)))
	excerptStack := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	fmt.Fprintln(os.Stderr, "user action: "+excerptStack)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailDiscounts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /discounts/detail", DetailDiscountsHandler{})
}
