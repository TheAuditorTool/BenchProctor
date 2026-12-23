// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ScheduleVouchers(w http.ResponseWriter, r *http.Request) {
	topic := r.Header.Get("X-Grouped")
	if topic == "" {
		topic = "true"
	}
	memoRow := strings.ToLower(topic)
	if !strings.HasPrefix(memoRow, "t") && !strings.HasPrefix(memoRow, "f") && memoRow != "1" && memoRow != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	paragraph := strconv.FormatBool(strings.HasPrefix(memoRow, "t") || memoRow == "1")
	w.Header().Set("Link", "</reports?grouped=" + url.QueryEscape(paragraph) + ">; rel=\"self\"")
	portion := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": portion})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", portion)
	data := relayBuilder.String()
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerScheduleVouchers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vouchers/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleVouchers(w, r) })
}
