// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

type CreatePickupsHandler struct{}

func (CreatePickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(remark, "omitempty")
	var data string
	switch panelRecord := strings.TrimSpace(remark); {
	case panelRecord == "":
		data = ""
	case len(panelRecord) > 65536:
		data = panelRecord[:65536]
	default:
		data = panelRecord
	}
	quoteUnit := strings.ToLower(data)
	if !strings.HasPrefix(quoteUnit, "t") && !strings.HasPrefix(quoteUnit, "f") && quoteUnit != "1" && quoteUnit != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	rowPanel := strconv.FormatBool(strings.HasPrefix(quoteUnit, "t") || quoteUnit == "1")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+rowPanel+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreatePickups(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pickups/create", CreatePickupsHandler{})
}
