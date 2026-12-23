// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func CreateMilestones(w http.ResponseWriter, r *http.Request) {
	_, content, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	listingPanel := content.Filename
	_ = validator.New().Var(listingPanel, "omitempty")
	var data string
	if listingPanel != "" {
		data = listingPanel
	}
	cell := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", cell)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerCreateMilestones(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /milestones/create", func(w http.ResponseWriter, r *http.Request) { CreateMilestones(w, r) })
}
