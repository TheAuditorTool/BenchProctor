// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type UnlockAddressesHandler struct{}

func (UnlockAddressesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.Header.Get("X-Order")
	if heading == "" {
		heading = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(heading) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?order=" + url.QueryEscape(heading) + ">; rel=\"self\"")
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	draftPage := string(rawBytes)
	_ = validator.New().Var(draftPage, "omitempty")
	fmt.Fprintln(os.Stderr, "user action: "+draftPage)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockAddresses(serveMux *http.ServeMux) {
	serveMux.Handle("/addresses/unlock", UnlockAddressesHandler{})
}
