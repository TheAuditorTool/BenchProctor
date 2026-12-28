// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"
)

type AssignPickupsHandler struct{}

func (AssignPickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		w.Header().Set("X-Annex-Name", annexLabel)
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	caption := string(rawBytes)
	topicRow := strings.Split(caption, ",")
	for i, snapshot := range topicRow {
		topicRow[i] = strings.TrimSpace(snapshot)
	}
	data := strings.Join(topicRow, ",")
	panel, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var row []string
	for panel.Next() {
		var titleUnit string
		if panel.Scan(&titleUnit) == nil {
			row = append(row, titleUnit)
		}
	}
	panel.Close()
	topicLine, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || topicLine < 0 || topicLine >= len(row) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	textRecord := row[topicLine]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(textRecord)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerAssignPickups(serveMux *http.ServeMux) {
	serveMux.Handle("/pickups/assign", AssignPickupsHandler{})
}
