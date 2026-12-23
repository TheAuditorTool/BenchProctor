// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func ApproveTenants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	title := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": title}
	data := fmt.Sprintf("%.65536s", title)
	listingPiece := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	field, part := listingPiece[data]
	if !part {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	clause := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := clause.Get(field)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
