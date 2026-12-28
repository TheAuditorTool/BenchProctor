// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
)

type ReassignDepartmentsHandler struct{}

func (ReassignDepartmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	chunkEntry := extent.Value
	summarySheet := strings.NewReplacer("\x00", "").Replace
	data := summarySheet(chunkEntry)
	blockBatch := r.Header.Get("X-Compact")
	if blockBatch == "" {
		blockBatch = "false"
	}
	headingStrip := strings.ToLower(blockBatch)
	if !strings.HasPrefix(headingStrip, "t") && !strings.HasPrefix(headingStrip, "f") && headingStrip != "1" && headingStrip != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	subjectSlip := strconv.FormatBool(strings.HasPrefix(headingStrip, "t") || headingStrip == "1")
	w.Header().Set("X-Compact", subjectSlip)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !validPattern.MatchString(data) {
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

func registerReassignDepartments(serveMux *http.ServeMux) {
	serveMux.Handle("/departments/reassign", ReassignDepartmentsHandler{})
}
