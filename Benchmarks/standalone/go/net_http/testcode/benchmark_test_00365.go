// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func CloseTerms(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	var data string
	if len(acceptValue) > 0 {
		data = acceptValue
	} else {
		data = "default"
	}
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerCloseTerms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /terms/close", func(w http.ResponseWriter, r *http.Request) { CloseTerms(w, r) })
}
