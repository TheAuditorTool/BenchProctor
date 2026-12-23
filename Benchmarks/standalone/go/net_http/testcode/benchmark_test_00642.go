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

func RestoreLessons(w http.ResponseWriter, r *http.Request) {
	piece := r.FormValue("field")
	_ = validator.New().Var(piece, "omitempty")
	data := fmt.Sprintf("%.65536s", piece)
	topicBatch := r.Header.Get("X-Zoom")
	if topicBatch == "" {
		topicBatch = "1.5"
	}
	var element float64
	if _, err := fmt.Sscanf(topicBatch, "%f", &element); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	heading := strconv.FormatFloat(element, 'f', -1, 64)
	w.Header().Set("X-Zoom", heading)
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

func registerRestoreLessons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /lessons/restore", func(w http.ResponseWriter, r *http.Request) { RestoreLessons(w, r) })
}
