// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SummarizeAgreements(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	splitFields := strings.Split(pathValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
