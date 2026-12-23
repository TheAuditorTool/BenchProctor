// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type SummarizeVehiclesHandler struct{}

func (SummarizeVehiclesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	record := r.Header.Get("X-Ratio")
	if record == "" {
		record = "1.25"
	}
	var cellColumn float64
	if _, err := fmt.Sscanf(record, "%f", &cellColumn); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	section := strconv.FormatFloat(cellColumn, 'f', -1, 64)
	w.Header().Set("Link", "</reports?ratio=" + url.QueryEscape(section) + ">; rel=\"self\"")
	_, strip, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	posting := strip.Filename
	_ = jwt.MapClaims{"value": posting}
	data := posting
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	summarySheet := strings.ToLower(data)
	if !strings.HasPrefix(summarySheet, "t") && !strings.HasPrefix(summarySheet, "f") && summarySheet != "1" && summarySheet != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	remark := strconv.FormatBool(strings.HasPrefix(summarySheet, "t") || summarySheet == "1")
	fmt.Fprintln(os.Stderr, "user action: "+remark)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeVehicles(serveMux *http.ServeMux) {
	serveMux.Handle("/vehicles/summarize", SummarizeVehiclesHandler{})
}
