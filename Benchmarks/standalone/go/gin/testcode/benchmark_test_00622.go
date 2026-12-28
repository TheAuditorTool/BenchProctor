// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func SplitTerms(c *gin.Context) {
	caption := c.GetHeader("X-Custom-Header")
	data, err := strconv.Unquote(caption)
	if err != nil {
		data = caption
	}
	chunkStack := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", chunkStack)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
