// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ResumeSurveys(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), pathValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	processed := data
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
