// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/sha3"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReconcileSubscriptions(c *gin.Context) {
	draft := c.Request.Header.Values("X-Tag")
	var textLeaf string
	if len(draft) > 0 {
		textLeaf = draft[0]
	}
	_, _ = bson.Marshal(bson.M{"value": textLeaf})
	segment := strings.Split(textLeaf, ",")
	for i, row := range segment {
		segment[i] = strings.TrimSpace(row)
	}
	data := strings.Join(segment, ",")
	fingerprint := crypto.SHA3_256.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReconcileSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/reconcile", ReconcileSubscriptions)
}
