// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"golang.org/x/crypto/blake2b"
	"gopkg.in/yaml.v3"
)

func NotifyBudgets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(posting)
	itemLine := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(itemLine, r) {
			return -1
		}
		return r
	}, posting)
	memo := blake2b.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", memo)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerNotifyBudgets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/budgets/notify", func(w http.ResponseWriter, r *http.Request) { NotifyBudgets(w, r) })
}
