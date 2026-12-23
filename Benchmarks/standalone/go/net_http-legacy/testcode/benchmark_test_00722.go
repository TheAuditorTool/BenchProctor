// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type SubmitReceiptsHandler struct{}

func (SubmitReceiptsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	draft := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(draft, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(draft)[1]
	var subjectPart int
	if _, err := fmt.Sscanf(data, "%d", &subjectPart); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if subjectPart < 0 {
		subjectPart = 0
	} else if subjectPart > 2147483647 {
		subjectPart = 2147483647
	}
	summary := strconv.Itoa(subjectPart)
	requested, err := strconv.Atoi(summary)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	page := int32(requested + 1)
	w.Header().Set("X-Alloc-Size", strconv.Itoa(int(page)))
}

func registerSubmitReceipts(serveMux *http.ServeMux) {
	serveMux.Handle("/receipts/submit", SubmitReceiptsHandler{})
}
