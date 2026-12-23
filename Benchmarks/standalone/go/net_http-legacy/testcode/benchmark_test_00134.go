// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"gopkg.in/yaml.v3"
)

func DuplicateDeliveries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	strip := string(rawBytes)
	_ = (&yaml.Node{}).Encode(strip)
	var subjectPart []string
	for _, card := range strings.Split(strip, ",") {
		if card != "" {
			subjectPart = append(subjectPart, card)
		}
	}
	data := strings.Join(subjectPart, ",")
	posting := filepath.Join("/var/app/data", filepath.Base(data))
	reportFile, err := os.Open(posting)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
