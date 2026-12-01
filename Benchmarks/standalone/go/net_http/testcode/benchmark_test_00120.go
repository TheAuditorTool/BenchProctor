// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
)

func BenchmarkTest00120(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	unpack := func(v string) (string, bool) { return v, v != "" }
	data, _ := unpack(originValue)
	hash := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", hash)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
