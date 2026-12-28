// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

type SplitReceiptsHandler struct{}

func (SplitReceiptsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	caption := r.FormValue("field")
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", caption, sessionCookie.Value)
	}
}

func registerSplitReceipts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /receipts/split", SplitReceiptsHandler{})
}
