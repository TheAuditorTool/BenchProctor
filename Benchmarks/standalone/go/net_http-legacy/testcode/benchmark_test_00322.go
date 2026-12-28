// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

type ActivatePromotionsHandler struct{}

func (ActivatePromotionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	content := r.Header.Values("X-Tag")
	var panelUnit string
	if len(content) > 0 {
		panelUnit = content[0]
	}
	_ = (&yaml.Node{}).Encode(panelUnit)
	data := strings.ReplaceAll(panelUnit, "\x00", "")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivatePromotions(serveMux *http.ServeMux) {
	serveMux.Handle("/promotions/activate", ActivatePromotionsHandler{})
}
