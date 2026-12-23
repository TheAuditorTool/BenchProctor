// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

type CancelCampaignsHandler struct{}

func (CancelCampaignsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.Header.Values("X-Tag")
	var excerptRecord string
	if len(block) > 0 {
		excerptRecord = block[0]
	}
	_ = jwt.MapClaims{"value": excerptRecord}
	var data string
	if excerptRecord != "" {
		data = excerptRecord
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	var card int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), recordID).Scan(&card)
	if card == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerCancelCampaigns(serveMux *http.ServeMux) {
	serveMux.Handle("/campaigns/cancel", CancelCampaignsHandler{})
}
