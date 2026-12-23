// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
)

func ListWishlists(w http.ResponseWriter, r *http.Request) {
	part := r.Host
	var data string
	if len(part) > 0 {
		data = part
	} else {
		data = "default"
	}
	requested, _ := strconv.Atoi(data)
	rowPage := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(rowPage)))
}
