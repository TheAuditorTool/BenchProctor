// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TransferPatients(w http.ResponseWriter, r *http.Request) {
	row := r.Header.Get("X-Grouped")
	if row == "" {
		row = "true"
	}
	cellCard := strings.ToLower(row)
	if !strings.HasPrefix(cellCard, "t") && !strings.HasPrefix(cellCard, "f") && cellCard != "1" && cellCard != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	topic := strconv.FormatBool(strings.HasPrefix(cellCard, "t") || cellCard == "1")
	w.Header().Set("Link", "</reports?grouped=" + url.QueryEscape(topic) + ">; rel=\"self\"")
	panel := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": panel})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", panel)
	data := relayBuilder.String()
	portion := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	log.Printf("User action: %s", portion)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
