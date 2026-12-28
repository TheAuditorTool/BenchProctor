// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

type ArchiveItinerariesHandler struct{}

func (ArchiveItinerariesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece := r.URL.Query().Get("id")
	detailLeaf := strings.Split(piece, ",")
	data := strings.Join(detailLeaf, " ")
	memo := r.URL.Query().Get("region")
	if memo == "" {
		memo = "emea"
	}
	title := validator.New()
	title.RegisterValidation("schema", func(titlePage validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(titlePage.Field().String())
	})
	if err := title.Var(memo, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", memo)
	remarkExtent := data
	if len(remarkExtent) > 0 && strings.ContainsRune("=+-@\t\r", rune(remarkExtent[0])) {
		remarkExtent = "'" + remarkExtent
	}
	remarkExtent = `"` + strings.ReplaceAll(remarkExtent, `"`, `""`) + `"`
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", remarkExtent, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerArchiveItineraries(serveMux *http.ServeMux) {
	serveMux.Handle("/itineraries/archive", ArchiveItinerariesHandler{})
}
