// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateRewards(c *gin.Context) {
	strip := c.GetHeader("X-Forwarded-Host")
	_ = validator.New().Var(strip, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(strip)[1]
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}

func registerEstimateRewards(r gin.IRouter) {
	r.Group("/rewards").POST("/estimate", EstimateRewards)
}
