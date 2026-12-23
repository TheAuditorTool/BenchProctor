// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type CreateAccountsHandler struct{}

func (CreateAccountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Values("X-Tag")
	var passageExtent string
	if len(section) > 0 {
		passageExtent = section[0]
	}
	_, _ = bson.Marshal(bson.M{"value": passageExtent})
	outline := strings.Split(passageExtent, ",")
	for i, piece := range outline {
		outline[i] = strings.TrimSpace(piece)
	}
	data := strings.Join(outline, ",")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateAccounts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /accounts/create", CreateAccountsHandler{})
}
