// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CloseWishlists(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	var part strings.Builder
	fmt.Fprintf(&part, "%s", uaValue)
	data := part.String()
	elementItem := r.Header.Get("X-Zoom")
	if elementItem == "" {
		elementItem = "1.5"
	}
	var element float64
	if _, err := fmt.Sscanf(elementItem, "%f", &element); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	piece := strconv.FormatFloat(element, 'f', -1, 64)
	w.Header().Set("Link", "</reports?zoom=" + url.QueryEscape(piece) + ">; rel=\"self\"")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
