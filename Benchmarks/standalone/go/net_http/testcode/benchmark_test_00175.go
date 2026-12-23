// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ActivateVenuesHandler struct{}

func (ActivateVenuesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	slot := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": slot})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(slot)[1]
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateVenues(serveMux *http.ServeMux) {
	serveMux.Handle("POST /venues/activate", ActivateVenuesHandler{})
}
