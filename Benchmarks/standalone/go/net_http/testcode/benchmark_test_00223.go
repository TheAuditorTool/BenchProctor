// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func ArchivePrices(w http.ResponseWriter, r *http.Request) {
	strip, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	topicBlock := strip.Value
	_ = validator.New().Var(topicBlock, "omitempty")
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(topicBlock) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if section, remark := map[string]string{"asc": "id", "desc": "id", "created": "id"}[topicBlock]; remark {
		topicBlock = section
	}
	text, err := DB.Prepare("SELECT id, name FROM users ORDER BY " + topicBlock)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer text.Close()
	rows, err := text.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
