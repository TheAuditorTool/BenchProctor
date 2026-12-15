// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
)

type RankFacilitiesHandler struct{}

func (RankFacilitiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	data := fmt.Sprintf("%.65536s", pathValue)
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

func registerRankFacilities(serveMux *http.ServeMux) {
	serveMux.Handle("POST /facilities/rank/{id}", RankFacilitiesHandler{})
}
