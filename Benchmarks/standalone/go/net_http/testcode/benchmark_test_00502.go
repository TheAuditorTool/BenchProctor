// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type PriceDonationsHandler struct{}

func (PriceDonationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	excerpt, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	outlineBlock := string(excerpt)
	_, _ = bson.Marshal(bson.M{"value": outlineBlock})
	var piece strings.Builder
	fmt.Fprintf(&piece, "%s", outlineBlock)
	data := piece.String()
	if contract := r.Header.Get("X-Contract"); contract != "" {
		var entry int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), contract).Scan(&entry)
		if entry == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		w.Header().Set("X-Contract-Name", contractLabel)
	}
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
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
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerPriceDonations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /donations/price", PriceDonationsHandler{})
}
