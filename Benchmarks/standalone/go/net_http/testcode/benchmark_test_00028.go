// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ScheduleForecastsHandler struct{}

func (ScheduleForecastsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	notice := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": notice})
	headingLot := context.WithValue(context.Background(), ctxKey("request_value"), notice)
	data, _ := headingLot.Value(ctxKey("request_value")).(string)
	title := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	title.Write([]byte(data))
	hashStr := hex.EncodeToString(title.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerScheduleForecasts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /forecasts/schedule", ScheduleForecastsHandler{})
}
