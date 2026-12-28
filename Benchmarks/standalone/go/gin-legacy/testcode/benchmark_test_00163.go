// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/sha3"
)

func SubmitLeases(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	data, err := strconv.Unquote(headerValue)
	if err != nil {
		data = headerValue
	}
	digest := sha3.New256()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
