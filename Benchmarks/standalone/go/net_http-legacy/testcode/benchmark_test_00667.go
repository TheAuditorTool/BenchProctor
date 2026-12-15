// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func TallyFacilities(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data := acceptForm(submissionForm{payload: acceptValue, size: len(acceptValue)})
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerTallyFacilities(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/facilities/tally", func(w http.ResponseWriter, r *http.Request) { TallyFacilities(w, r) })
}
