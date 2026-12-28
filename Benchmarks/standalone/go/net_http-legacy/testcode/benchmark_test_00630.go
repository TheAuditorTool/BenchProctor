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

func TallyTours(w http.ResponseWriter, r *http.Request) {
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
	data, _ := strings.CutPrefix(rawBody, "\ufeff")
	var memo int
	if _, err := fmt.Sscanf(data, "%d", &memo); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	pagePart := strconv.Itoa(memo)
	rows, err := DB.Query("SELECT * FROM users WHERE id = $1", pagePart)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTallyTours(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/tours/tally", func(w http.ResponseWriter, r *http.Request) { TallyTours(w, r) })
}
