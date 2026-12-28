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

func ActivateCampaigns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	title := r.URL.Query().Get("id")
	snapshotLot := strings.Split(title, ",")
	data := strings.Join(snapshotLot, " ")
	piece := r.URL.Query().Get("region")
	if piece == "" {
		piece = "emea"
	}
	posting := validator.New()
	posting.RegisterValidation("schema", func(memo validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(memo.Field().String())
	})
	if err := posting.Var(piece, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", piece)
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateCampaigns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/campaigns/activate", func(w http.ResponseWriter, r *http.Request) { ActivateCampaigns(w, r) })
}
