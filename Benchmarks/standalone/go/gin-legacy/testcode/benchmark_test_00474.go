// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type RankCategoriesHandler struct{}

func (RankCategoriesHandler) handle(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	os.Remove("/var/app/data/" + originValue)
	c.JSON(200, gin.H{"code": "OK"})
}
