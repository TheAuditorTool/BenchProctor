// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strconv"
)

func TransferSuppliers(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Get("X-Custom-Header")
	data, err := strconv.Unquote(content)
	if err != nil {
		data = content
	}
	contentSlip := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", contentSlip)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
