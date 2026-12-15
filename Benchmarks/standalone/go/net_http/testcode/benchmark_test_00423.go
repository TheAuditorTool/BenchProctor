// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

type CreateWorkordersHandler struct{}

func (CreateWorkordersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(xmlBody)
	var data string
	if len(xmlBody) > 0 {
		data = xmlBody
	} else {
		data = "default"
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateWorkorders(serveMux *http.ServeMux) {
	serveMux.Handle("POST /workorders/create", CreateWorkordersHandler{})
}
