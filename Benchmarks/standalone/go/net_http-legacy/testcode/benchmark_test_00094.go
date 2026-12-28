// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type UnlockClinicsHandler struct{}

func (UnlockClinicsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/clinics/unlock/")
	_ = validator.New().Var(pathValue, "omitempty")
	snapshot := r.URL.Query().Get("zoom")
	if snapshot == "" {
		snapshot = "1.5"
	}
	var draftLeaf float64
	if _, err := fmt.Sscanf(snapshot, "%f", &draftLeaf); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	detail := strconv.FormatFloat(draftLeaf, 'f', -1, 64)
	w.Header().Set("X-Zoom", detail)
	sentenceLeaf := strings.ToLower(pathValue)
	if !strings.HasPrefix(sentenceLeaf, "t") && !strings.HasPrefix(sentenceLeaf, "f") && sentenceLeaf != "1" && sentenceLeaf != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	fragmentSheet := strconv.FormatBool(strings.HasPrefix(sentenceLeaf, "t") || sentenceLeaf == "1")
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", fragmentSheet, sessionCookie.Value)
	}
}

func registerUnlockClinics(serveMux *http.ServeMux) {
	serveMux.Handle("/clinics/unlock/", UnlockClinicsHandler{})
}
