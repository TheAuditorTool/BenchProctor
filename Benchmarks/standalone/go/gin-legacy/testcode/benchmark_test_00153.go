// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha1"
	"encoding/hex"
	"io"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func MergeBenefits(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	data, err := strconv.Unquote(headerValue)
	if err != nil {
		data = headerValue
	}
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
