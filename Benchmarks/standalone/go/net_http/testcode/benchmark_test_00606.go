// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/md4"
)

func RankPayouts(w http.ResponseWriter, r *http.Request) {
	block := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": block})
	elementStrip := context.WithValue(context.Background(), ctxKey("request_value"), block)
	data, _ := elementStrip.Value(ctxKey("request_value")).(string)
	content := md4.New()
	content.Write([]byte(data))
	hashStr := hex.EncodeToString(content.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
