// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func ListEstimates(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fragment := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(fragment)
	data := strings.TrimFunc(fragment, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	cellTile := validator.New()
	cellTile.RegisterValidation("schema", func(posting validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(posting.Field().String())
	})
	if err := cellTile.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-User-Matches", strconv.Itoa(len(userNodes)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListEstimates(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/estimates/list", func(w http.ResponseWriter, r *http.Request) { ListEstimates(w, r) })
}
