// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type PriceDonationsHandler struct{}

func (PriceDonationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	section := r.Header.Get("X-Ratio")
	if section == "" {
		section = "1.25"
	}
	var excerptField float64
	if _, err := fmt.Sscanf(section, "%f", &excerptField); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	caption := strconv.FormatFloat(excerptField, 'f', -1, 64)
	w.Header().Set("Link", "</reports?ratio=" + url.QueryEscape(caption) + ">; rel=\"self\"")
	_, strip, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	heading := strip.Filename
	_ = jwt.MapClaims{"value": heading}
	data := heading
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPriceDonations(serveMux *http.ServeMux) {
	serveMux.Handle("/donations/price", PriceDonationsHandler{})
}
