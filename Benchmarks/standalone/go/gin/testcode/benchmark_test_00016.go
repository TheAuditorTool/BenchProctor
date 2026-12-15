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

func UnlockProducts(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	data := strings.Join(strings.FieldsFunc(nestedValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	contentMac := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	contentMac.Write([]byte(data))
	hashStr := hex.EncodeToString(contentMac.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
