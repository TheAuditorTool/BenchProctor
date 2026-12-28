// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SubmitWarranties(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	excerptItem := panel.Value
	_ = validator.New().Var(excerptItem, "omitempty")
	snapshot := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(snapshot, r) {
			return -1
		}
		return r
	}, excerptItem)
	itemCard, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var fragmentBlock []string
	for itemCard.Next() {
		var headingStrip string
		if itemCard.Scan(&headingStrip) == nil {
			fragmentBlock = append(fragmentBlock, headingStrip)
		}
	}
	itemCard.Close()
	remarkStrip, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || remarkStrip < 0 || remarkStrip >= len(fragmentBlock) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	captionUnit := fragmentBlock[remarkStrip]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(captionUnit)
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
