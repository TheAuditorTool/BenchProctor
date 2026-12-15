// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"time"

	"gopkg.in/yaml.v3"
)

func ReopenLeases(w http.ResponseWriter, r *http.Request) {
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), hostValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	processed := data
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", processed, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenLeases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /leases/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenLeases(w, r) })
}
