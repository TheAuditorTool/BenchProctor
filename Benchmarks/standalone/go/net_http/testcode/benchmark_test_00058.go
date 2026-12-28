// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type RestoreChannelsHandler struct{}

func (RestoreChannelsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	detail := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(detail, r) {
			return -1
		}
		return r
	}, uaValue)
	memoRow := r.URL.Query().Get("view")
	if memoRow == "" {
		memoRow = "summary"
	}
	record := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !record.MatchString(memoRow) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(memoRow) + ">; rel=\"self\"")
	listing := validator.New()
	listing.RegisterValidation("schema", func(stripUnit validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(stripUnit.Field().String())
	})
	if err := listing.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}

func registerRestoreChannels(serveMux *http.ServeMux) {
	serveMux.Handle("POST /channels/restore", RestoreChannelsHandler{})
}
