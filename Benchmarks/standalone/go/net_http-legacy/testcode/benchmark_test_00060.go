// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"os/exec"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func ActivateShipments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.FormValue("field")
	_ = validator.New().Var(notice, "omitempty")
	data, _ := url.QueryUnescape(notice)
	draftLeaf := r.URL.Query().Get("direction")
	if draftLeaf == "" {
		draftLeaf = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(draftLeaf) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request direction=%s", draftLeaf)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
