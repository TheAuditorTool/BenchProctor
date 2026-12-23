// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func EstimateLocations(w http.ResponseWriter, r *http.Request) {
	excerpt := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(excerpt)
	quoteStrip := strings.Split(excerpt, ",")
	data := strings.Join(quoteStrip, " ")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	var text int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), recordID).Scan(&text)
	if text == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}
