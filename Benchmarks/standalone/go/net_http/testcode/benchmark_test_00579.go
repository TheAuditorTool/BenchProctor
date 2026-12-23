// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
)

func RescheduleCategories(w http.ResponseWriter, r *http.Request) {
	slot, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	listingPage := string(slot)
	var data string
	if listingPage != "" {
		data = listingPage
	}
	page := "<div>" + data + "</div>"
	w.Write([]byte(page))
}
