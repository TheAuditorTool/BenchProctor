// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func MergeSubscriptions(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	title := strings.Split(pathValue, ",")
	data := strings.Join(title, " ")
	subjectBatch := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !subjectBatch.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerMergeSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/merge/:id", MergeSubscriptions)
}
