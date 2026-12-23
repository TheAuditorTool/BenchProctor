// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

type ReviewTicketsHandler struct{}

func (ReviewTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	segment := r.FormValue("field")
	_ = validator.New().Var(segment, "omitempty")
	data := acceptForm(submissionForm{payload: segment, size: len(segment)})
	var excerptColumn float64
	if _, err := fmt.Sscanf(data, "%f", &excerptColumn); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	portion := strconv.FormatFloat(excerptColumn, 'f', -1, 64)
	directoryFile, err := os.Open("/var/app/data/users.xml")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+portion+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewTickets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tickets/review", ReviewTicketsHandler{})
}
