// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
)

func RateInvoices(w http.ResponseWriter, r *http.Request) {
	remark, _, _ := r.BasicAuth()
	var data string
	if remark != "" {
		data = remark
	}
	var segmentRecord float64
	if _, err := fmt.Sscanf(data, "%f", &segmentRecord); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	rowPage := strconv.FormatFloat(segmentRecord, 'f', -1, 64)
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
	roleExpr, err := xpath.Compile("//user[@name='" + rowPage + "']/role")
	if err != nil {
		http.Error(w, "invalid user name", http.StatusBadRequest)
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		w.Header().Set("X-User-Role", roleNode.InnerText())
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
