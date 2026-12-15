// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ArchiveLoansHandler struct{}

func (ArchiveLoansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": graphqlVar})
	data, unquoteErr := strconv.Unquote(graphqlVar)
	if unquoteErr != nil {
		data = graphqlVar
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerArchiveLoans(serveMux *http.ServeMux) {
	serveMux.Handle("POST /loans/archive", ArchiveLoansHandler{})
}
