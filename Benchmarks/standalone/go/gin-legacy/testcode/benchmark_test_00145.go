// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func UnlockCarts(c *gin.Context) {
	segment := c.Param("id")
	var data string
	switch entryPanel := strings.TrimSpace(segment); {
	case entryPanel == "":
		data = ""
	case len(entryPanel) > 65536:
		data = entryPanel[:65536]
	default:
		data = entryPanel
	}
	chunk := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", chunk)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
