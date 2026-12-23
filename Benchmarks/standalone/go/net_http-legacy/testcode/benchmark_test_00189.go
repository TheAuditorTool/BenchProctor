// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ActivatePledges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	card := string(rawBytes)
	_ = jwt.MapClaims{"value": card}
	var rowSlip strings.Builder
	fmt.Fprintf(&rowSlip, "%s", card)
	data := rowSlip.String()
	if contract := r.Header.Get("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		w.Header().Set("X-Contract-Name", contractLabel)
	}
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
