// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

type CancelWishlistsHandler struct{}

func (CancelWishlistsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var part struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&part); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	extentBatch := part.Item.Value
	column := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(column, r) {
			return -1
		}
		return r
	}, extentBatch)
	record := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !record.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerCancelWishlists(serveMux *http.ServeMux) {
	serveMux.Handle("POST /wishlists/cancel", CancelWishlistsHandler{})
}
