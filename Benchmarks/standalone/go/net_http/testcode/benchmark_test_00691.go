// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"

	"gopkg.in/yaml.v3"
)

type RateShipmentsHandler struct{}

func (RateShipmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-View")
	if caption == "" {
		caption = "summary"
	}
	exec.Command("logger", "-t", "report-api", "--", caption).Run()
	chunkLeaf, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(chunkLeaf)
	var data string
	if len(chunkLeaf) > 0 {
		data = chunkLeaf
	} else {
		data = "default"
	}
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerRateShipments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shipments/rate", RateShipmentsHandler{})
}
