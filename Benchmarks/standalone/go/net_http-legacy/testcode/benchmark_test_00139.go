// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func CancelCollections(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	caption := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !caption.MatchString(rawBody) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+rawBody)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
