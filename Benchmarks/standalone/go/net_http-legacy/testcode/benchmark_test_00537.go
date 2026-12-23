// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/go-playground/validator/v10"
)

type NotifySegmentsHandler struct{}

func (NotifySegmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fragment := r.Header.Get("X-Ratio")
	if fragment == "" {
		fragment = "1.25"
	}
	var elementBlock float64
	if _, err := fmt.Sscanf(fragment, "%f", &elementBlock); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	detail := strconv.FormatFloat(elementBlock, 'f', -1, 64)
	w.Header().Set("X-Ratio", detail)
	slot := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(slot, "omitempty")
	excerpt := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(excerpt, r) {
			return -1
		}
		return r
	}, slot)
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

func registerNotifySegments(serveMux *http.ServeMux) {
	serveMux.Handle("/segments/notify", NotifySegmentsHandler{})
}
