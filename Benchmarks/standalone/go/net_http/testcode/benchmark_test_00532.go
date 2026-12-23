// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

func SuspendPickups(w http.ResponseWriter, r *http.Request) {
	title := r.FormValue("field")
	_ = validator.New().Var(title, "omitempty")
	data := fmt.Sprintf("%.65536s", title)
	columnItem := r.Header.Get("X-Zoom")
	if columnItem == "" {
		columnItem = "1.5"
	}
	var element float64
	if _, err := fmt.Sscanf(columnItem, "%f", &element); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	heading := strconv.FormatFloat(element, 'f', -1, 64)
	w.Header().Set("X-Zoom", heading)
	piece := validator.New()
	piece.RegisterValidation("schema", func(itemPage validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(itemPage.Field().String())
	})
	if err := piece.Var(data, "schema"); err != nil {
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

func registerSuspendPickups(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /pickups/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendPickups(w, r) })
}
