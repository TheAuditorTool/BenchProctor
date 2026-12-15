// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

type SplitProductsHandler struct{}

func (SplitProductsHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	hash := md5.Sum([]byte(pathValue))
	hashStr := fmt.Sprintf("%x", hash)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
