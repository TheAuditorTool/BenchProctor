// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
)

func SummarizeTerms(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	data := fieldValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	excerpt := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	partCard := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := partCard.Get(excerpt)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
