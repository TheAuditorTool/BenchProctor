// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ResumeEventsHandler struct{}

func (ResumeEventsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("Referer")
	_ = validator.New().Var(record, "omitempty")
	var sheetCard strings.Builder
	fmt.Fprintf(&sheetCard, "%s", record)
	data := sheetCard.String()
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerResumeEvents(serveMux *http.ServeMux) {
	serveMux.Handle("POST /events/resume", ResumeEventsHandler{})
}
