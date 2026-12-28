// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type SettleDiscountsHandler struct{}

func (SettleDiscountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.URL.Query().Get("region")
	if record == "" {
		record = "emea"
	}
	memoLine := validator.New()
	memoLine.RegisterValidation("schema", func(summary validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(summary.Field().String())
	})
	if err := memoLine.Var(record, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", record)
	_, memo, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	caption := memo.Filename
	_ = validator.New().Var(caption, "omitempty")
	var data string
	if caption != "" {
		data = caption
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerSettleDiscounts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /discounts/settle", SettleDiscountsHandler{})
}
