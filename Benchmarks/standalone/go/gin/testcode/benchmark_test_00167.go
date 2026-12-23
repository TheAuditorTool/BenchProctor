// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignUnits(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_, _ = bson.Marshal(bson.M{"value": rawBody})
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(rawBody))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
