// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SplitCustomers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	caption := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(caption, r) {
			return -1
		}
		return r
	}, graphqlVar)
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	fragmentRecord, draft := bits.Add32(uint32(requested), 1, 0)
	if draft != 0 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(uint64(fragmentRecord), 10))
}
