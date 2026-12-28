// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"encoding/hex"
	"io"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func FinalizeTimesheets(w http.ResponseWriter, r *http.Request) {
	notice, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	headingColumn := string(notice)
	_, _ = bson.Marshal(bson.M{"value": headingColumn})
	data := strings.TrimFunc(headingColumn, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	bodyDigest := md5.New()
	if _, err := io.Copy(bodyDigest, strings.NewReader(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	hashStr := hex.EncodeToString(bodyDigest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
