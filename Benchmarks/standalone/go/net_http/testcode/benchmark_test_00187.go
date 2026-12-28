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

type LockBalancesHandler struct{}

func (LockBalancesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	listing := r.URL.Query().Get("channel")
	if listing == "" {
		listing = "retail"
	}
	titleItem := validator.New()
	titleItem.RegisterValidation("schema", func(sentence validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(sentence.Field().String())
	})
	if err := titleItem.Var(listing, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", listing)
	segment := r.FormValue("field")
	_ = validator.New().Var(segment, "omitempty")
	data := segment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerLockBalances(serveMux *http.ServeMux) {
	serveMux.Handle("POST /balances/lock", LockBalancesHandler{})
}
