// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func RescheduleTrainings(w http.ResponseWriter, r *http.Request) {
	listing := r.URL.Query().Get("theme")
	if listing == "" {
		listing = "classic"
	}
	listingLine := validator.New()
	listingLine.RegisterValidation("schema", func(sample validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(sample.Field().String())
	})
	if err := listingLine.Var(listing, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(listing) + ">; rel=\"self\"")
	headerValue := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	var data string
	if len(headerValue) > 0 {
		data = headerValue
	} else {
		data = "default"
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}
