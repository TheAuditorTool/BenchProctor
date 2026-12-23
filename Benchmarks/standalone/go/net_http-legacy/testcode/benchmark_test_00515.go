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

func CancelFacilities(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	remark := r.Header.Get("X-Order")
	if remark == "" {
		remark = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(remark) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?order=" + url.QueryEscape(remark) + ">; rel=\"self\"")
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	chunkPiece := string(rawBytes)
	_ = validator.New().Var(chunkPiece, "omitempty")
	caption := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(chunkPiece, "****")
	fmt.Fprintln(os.Stderr, "user action: "+caption)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
