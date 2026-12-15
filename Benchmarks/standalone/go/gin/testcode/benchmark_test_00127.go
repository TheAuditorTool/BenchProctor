// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RankPackages(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data := strings.TrimFunc(pathValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	c.Redirect(http.StatusFound, data)
}
