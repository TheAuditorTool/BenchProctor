// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RateVouchers(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": graphqlVar})
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), graphqlVar)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRateVouchers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vouchers/rate", func(w http.ResponseWriter, r *http.Request) { RateVouchers(w, r) })
}
