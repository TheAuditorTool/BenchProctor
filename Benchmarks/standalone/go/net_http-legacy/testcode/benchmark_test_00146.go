// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"html"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ApproveParcels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var subject struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&subject); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	textItem := subject.Item.Value
	_ = jwt.MapClaims{"value": textItem}
	data := strings.ReplaceAll(textItem, "\x00", "")
	stripGroup := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	memoColumn, entryField := stripGroup[data]
	if !entryField {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(memoColumn) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerApproveParcels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/parcels/approve", func(w http.ResponseWriter, r *http.Request) { ApproveParcels(w, r) })
}
