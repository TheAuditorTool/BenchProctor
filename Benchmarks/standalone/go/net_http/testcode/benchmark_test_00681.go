// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func RankClinics(w http.ResponseWriter, r *http.Request) {
	clause := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(clause)
	data := fmt.Sprintf("%.65536s", clause)
	elementStrip := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !elementStrip[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	card := "/var/app/data/" + data
	reportFile, err := os.Open(card)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
