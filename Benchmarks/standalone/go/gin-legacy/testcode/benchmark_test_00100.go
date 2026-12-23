// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ActivateKits(c *gin.Context) {
	strip := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(strip, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(strip)[1]
	requested, _ := strconv.Atoi(data)
	cellBlock := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(cellBlock)))
}

func registerActivateKits(r gin.IRouter) {
	r.Group("/kits").POST("/activate", ActivateKits)
}
