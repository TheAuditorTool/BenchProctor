// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	_ "golang.org/x/crypto/sha3"
)

func TransferSubscriptions(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	fingerprint := crypto.SHA3_256.New()
	fingerprint.Write([]byte(headerValue))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
