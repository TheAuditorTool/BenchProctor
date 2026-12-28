// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func SuspendReturns(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	var data string
	switch record := strings.TrimSpace(headerValue); {
	case record == "":
		data = ""
	case len(record) > 65536:
		data = record[:65536]
	default:
		data = record
	}
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
