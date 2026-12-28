// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type RescheduleSuppliersHandler struct{}

func (RescheduleSuppliersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var piece struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&piece)
	listingGroup := piece.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": listingGroup})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(listingGroup)[1]
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRescheduleSuppliers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /suppliers/reschedule", RescheduleSuppliersHandler{})
}
