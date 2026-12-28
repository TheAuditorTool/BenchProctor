// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

func SplitPrescriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.Header.Get("Accept")
	cardField := strings.Split(posting, ",")
	for i, sentenceStrip := range cardField {
		cardField[i] = strings.TrimSpace(sentenceStrip)
	}
	data := strings.Join(cardField, ",")
	remarkItem := strings.ToLower(data)
	if !strings.HasPrefix(remarkItem, "t") && !strings.HasPrefix(remarkItem, "f") && remarkItem != "1" && remarkItem != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	detailPanel := strconv.FormatBool(strings.HasPrefix(remarkItem, "t") || remarkItem == "1")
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+detailPanel+"']"); account != nil {
		w.Header().Set("X-User-Id", account.SelectAttr("id"))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitPrescriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/prescriptions/split", func(w http.ResponseWriter, r *http.Request) { SplitPrescriptions(w, r) })
}
