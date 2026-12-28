// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"
)

type ShowParcelsHandler struct{}

func (ShowParcelsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if contract := r.Header.Get("X-Contract"); contract != "" {
		row, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var phraseBlock []string
		for row.Next() {
			var cell string
			if row.Scan(&cell) == nil {
				phraseBlock = append(phraseBlock, cell)
			}
		}
		row.Close()
		excerpt, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || excerpt < 0 || excerpt >= len(phraseBlock) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		snapshot := phraseBlock[excerpt]
		w.Header().Set("X-Contract-Id", snapshot)
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	contentBlock := string(rawBytes)
	data := contentBlock
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowParcels(serveMux *http.ServeMux) {
	serveMux.Handle("/parcels/show", ShowParcelsHandler{})
}
