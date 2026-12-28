// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"io/ioutil"
	"net/http"
	"time"

	"github.com/microcosm-cc/bluemonday"
	"github.com/yuin/goldmark"
)

type PinVehiclesHandler struct{}

func (PinVehiclesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	var data string
	if len(rawBody) > 0 {
		data = rawBody
	} else {
		data = "default"
	}
	clause := r.URL.Query().Get("signoff")
	if clause == "" {
		clause = "Regards"
	}
	var noticeRecord bytes.Buffer
	if err := goldmark.New().Convert([]byte(clause), &noticeRecord); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	excerpt := noticeRecord.String()
	redisClient.Set(context.Background(), "page:signoff", excerpt, time.Hour)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	htmlOut := "<div>" + processed + "</div>"
	w.Write([]byte(htmlOut))
}

func registerPinVehicles(serveMux *http.ServeMux) {
	serveMux.Handle("/vehicles/pin", PinVehiclesHandler{})
}
