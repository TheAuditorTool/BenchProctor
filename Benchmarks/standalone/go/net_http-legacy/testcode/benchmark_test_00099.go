// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"math/bits"
	"net/http"
	"strconv"
	"strings"
)

type CreateQuotesHandler struct{}

func (CreateQuotesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	item, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	fieldTile := string(item)
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, fieldTile)
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	notice, remarkSheet := bits.Add32(uint32(requested), 1, 0)
	if remarkSheet != 0 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(uint64(notice), 10))
}

func registerCreateQuotes(serveMux *http.ServeMux) {
	serveMux.Handle("/quotes/create", CreateQuotesHandler{})
}
