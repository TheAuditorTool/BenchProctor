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

func RescheduleDiscounts(c *gin.Context) {
	phrase := c.Request.Header.Values("X-Tag")
	var slotStack string
	if len(phrase) > 0 {
		slotStack = phrase[0]
	}
	_, _ = bson.Marshal(bson.M{"value": slotStack})
	data, _ := strings.CutPrefix(slotStack, "\ufeff")
	remark := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	remark.Write([]byte(data))
	hashStr := hex.EncodeToString(remark.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
