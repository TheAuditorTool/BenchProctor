// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type CloseClaimsHandler struct{}

func (CloseClaimsHandler) handle(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data := fmt.Sprintf("%.65536s", originValue)
	hash := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", hash)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
