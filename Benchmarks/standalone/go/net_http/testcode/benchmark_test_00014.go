// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettlePayouts(w http.ResponseWriter, r *http.Request) {
	var notice struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&notice); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	tileColumn := notice.Payload
	_, _ = bson.Marshal(bson.M{"value": tileColumn})
	data := strings.TrimFunc(tileColumn, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
