// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type ResumePeriodsHandler struct{}

func (ResumePeriodsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := strings.TrimPrefix(r.URL.Path, "/periods/resume/")
	_ = (&yaml.Node{}).Encode(notice)
	data := strings.Join(strings.FieldsFunc(notice, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	cellSlip := r.URL.Query().Get("comment")
	if cellSlip == "" {
		cellSlip = "none"
	}
	card := cellSlip
	if len(card) > 0 && strings.ContainsRune("=+-@\t\r", rune(card[0])) {
		card = "'" + card
	}
	card = `"` + strings.ReplaceAll(card, `"`, `""`) + `"`
	if title, err := os.OpenFile("/var/app/exports/comment_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		title.WriteString(card + ",submitted\n")
		title.Close()
	}
	content := validator.New()
	content.RegisterValidation("schema", func(sheetLot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(sheetLot.Field().String())
	})
	if err := content.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerResumePeriods(serveMux *http.ServeMux) {
	serveMux.Handle("/periods/resume/", ResumePeriodsHandler{})
}
