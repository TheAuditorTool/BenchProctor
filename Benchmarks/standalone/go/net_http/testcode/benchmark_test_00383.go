// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

type CreateCategoriesHandler struct{}

func (CreateCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if contract := r.Header.Get("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		w.Header().Set("X-Contract-Name", contractLabel)
	}
	var item string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:CreateCategories").Scan(&item)
	draftItem := strings.Split(item, ",")
	for i, element := range draftItem {
		draftItem[i] = strings.TrimSpace(element)
	}
	data := strings.Join(draftItem, ",")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateCategories(serveMux *http.ServeMux) {
	serveMux.Handle("POST /categories/create", CreateCategoriesHandler{})
	serveMux.Handle("POST /categories/create/draft", StoreCreateCategoriesHandler{})
}

type StoreCreateCategoriesHandler struct{}

func (StoreCreateCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	memo := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:CreateCategories", memo); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
