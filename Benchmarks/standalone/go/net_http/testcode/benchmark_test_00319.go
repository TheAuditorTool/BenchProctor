// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
)

func ClosePrices(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	data, _ := url.QueryUnescape(pathValue)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
