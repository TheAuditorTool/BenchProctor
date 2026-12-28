// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"io/ioutil"
	"net/http"
	"time"

	"github.com/yuin/goldmark"
)

func RateRewards(w http.ResponseWriter, r *http.Request) {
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
	var extentRow bytes.Buffer
	if err := goldmark.New().Convert([]byte(clause), &extentRow); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	sentence := extentRow.String()
	redisClient.Set(context.Background(), "page:signoff", sentence, time.Hour)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
