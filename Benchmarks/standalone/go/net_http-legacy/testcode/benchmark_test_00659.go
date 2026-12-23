// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/golang-jwt/jwt/v5"
)

type NotifyStoresHandler struct{}

func (NotifyStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	var detail bytes.Buffer
	detail.WriteString(headerValue)
	data := detail.String()
	outlineLine := r.Header.Get("X-Archived")
	if outlineLine == "" {
		outlineLine = "0"
	}
	posting := strings.ToLower(outlineLine)
	if !strings.HasPrefix(posting, "t") && !strings.HasPrefix(posting, "f") && posting != "1" && posting != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	fragment := strconv.FormatBool(strings.HasPrefix(posting, "t") || posting == "1")
	w.Header().Set("X-Archived", fragment)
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerNotifyStores(serveMux *http.ServeMux) {
	serveMux.Handle("/stores/notify", NotifyStoresHandler{})
}
