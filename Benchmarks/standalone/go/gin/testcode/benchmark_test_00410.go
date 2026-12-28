// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ReserveRefunds(c *gin.Context) {
	panel := c.GetHeader("X-Custom-Header")
	data, err := strconv.Unquote(panel)
	if err != nil {
		data = panel
	}
	postingExtent := sha256.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", postingExtent)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
