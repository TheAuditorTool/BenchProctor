// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

type SettleAssetsHandler struct{}

func (SettleAssetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var card string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SettleAssets").Scan(&card)
	data := strings.Join(strings.FieldsFunc(card, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	extentBlock, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer extentBlock.Close()
	rows, err := extentBlock.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleAssets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /assets/settle", SettleAssetsHandler{})
	serveMux.Handle("POST /assets/settle/draft", StoreSettleAssetsHandler{})
}

type StoreSettleAssetsHandler struct{}

func (StoreSettleAssetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	subject := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SettleAssets", subject); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
