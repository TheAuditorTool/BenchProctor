// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type PausePeriodsHandler struct{}

func (PausePeriodsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	remark := r.URL.Query().Get("bundle")
	if remark == "" {
		remark = "Monitor arm"
	}
	var slotUnit int64
	gormDB.Table("products").Where("name = ?", remark).Count(&slotUnit)
	w.Header().Set("X-Bundle-Count", strconv.FormatInt(slotUnit, 10))
	quote := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(quote)
	data := strings.Join(strings.FieldsFunc(quote, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	query := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(query)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPausePeriods(serveMux *http.ServeMux) {
	serveMux.Handle("POST /periods/pause", PausePeriodsHandler{})
}
