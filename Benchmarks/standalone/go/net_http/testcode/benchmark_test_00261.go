// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyWorkorders(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Values("X-Tag")
	var extentLeaf string
	if len(content) > 0 {
		extentLeaf = content[0]
	}
	_, _ = bson.Marshal(bson.M{"value": extentLeaf})
	part := strings.Split(extentLeaf, ",")
	for i, subject := range part {
		part[i] = strings.TrimSpace(subject)
	}
	data := strings.Join(part, ",")
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
