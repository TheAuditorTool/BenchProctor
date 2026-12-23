// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type PublishLoansHandler struct{}

func (PublishLoansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": detail}
	var data string
	if len(detail) > 0 {
		data = detail
	} else {
		data = "default"
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerPublishLoans(serveMux *http.ServeMux) {
	serveMux.Handle("/loans/publish", PublishLoansHandler{})
}
