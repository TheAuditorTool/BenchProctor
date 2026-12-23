// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

type PrioritizePackagesHandler struct{}

func (PrioritizePackagesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := r.Header.Values("X-Tag")
	var cellStack string
	if len(cell) > 0 {
		cellStack = cell[0]
	}
	_ = jwt.MapClaims{"value": cellStack}
	var data string
	if cellStack != "" {
		data = cellStack
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerPrioritizePackages(serveMux *http.ServeMux) {
	serveMux.Handle("/packages/prioritize", PrioritizePackagesHandler{})
}
