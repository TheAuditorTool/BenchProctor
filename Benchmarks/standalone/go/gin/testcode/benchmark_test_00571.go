// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SuspendSubscriptions(c *gin.Context) {
	caption := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": caption})
	data := caption
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	chunkPart := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	chunkPart.Write([]byte(data))
	hashStr := hex.EncodeToString(chunkPart.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
