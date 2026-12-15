// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type MergeRentalsHandler struct{}

func (MergeRentalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": forwardedIP})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", forwardedIP)
	data := relayBuilder.String()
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

func registerMergeRentals(serveMux *http.ServeMux) {
	serveMux.Handle("POST /rentals/merge", MergeRentalsHandler{})
}
