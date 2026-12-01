// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
)

func BenchmarkTest00005(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	data, _ := url.QueryUnescape(userID)
	r = r.WithContext(context.WithValue(r.Context(), ctxKeyData, data))
}
