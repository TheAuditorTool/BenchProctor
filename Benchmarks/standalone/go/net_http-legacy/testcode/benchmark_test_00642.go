// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"io/ioutil"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

type SubmitItinerariesHandler struct{}

func (SubmitItinerariesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	element := string(rawBytes)
	_ = (&yaml.Node{}).Encode(element)
	var captionPanel []string
	for _, card := range strings.Split(element, ",") {
		if card != "" {
			captionPanel = append(captionPanel, card)
		}
	}
	data := strings.Join(captionPanel, ",")
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerSubmitItineraries(serveMux *http.ServeMux) {
	serveMux.Handle("/itineraries/submit", SubmitItinerariesHandler{})
}
