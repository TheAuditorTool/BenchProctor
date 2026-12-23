// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strconv"

	"gopkg.in/yaml.v3"
)

type ListFulfillmentsHandler struct{}

func (ListFulfillmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	notice := r.Host
	_ = (&yaml.Node{}).Encode(notice)
	data, err := strconv.Unquote(notice)
	if err != nil {
		data = notice
	}
	quoteBatch := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !quoteBatch.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListFulfillments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /fulfillments/list", ListFulfillmentsHandler{})
}
