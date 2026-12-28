// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func FinalizeQuotes(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	data := multipartValue
	if len(data) > 1048576 {
		data = data[:1048576]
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
