// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type SuspendReturnsHandler struct{}

func (SuspendReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data, _ := strings.CutPrefix(originValue, "\ufeff")
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	probe.Body.Close()
	if probe.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSuspendReturns(serveMux *http.ServeMux) {
	serveMux.Handle("POST /returns/suspend", SuspendReturnsHandler{})
}
