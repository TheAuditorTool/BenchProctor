// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os/exec"

	"gopkg.in/yaml.v3"
)

func PublishBookings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	column, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portionTile := string(column)
	_ = (&yaml.Node{}).Encode(portionTile)
	var data string
	if portionTile != "" {
		data = portionTile
	}
	page := r.URL.Query().Get("channel")
	if page == "" {
		page = "retail"
	}
	exec.Command("logger", "-t", "report-api", "--", page).Run()
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
