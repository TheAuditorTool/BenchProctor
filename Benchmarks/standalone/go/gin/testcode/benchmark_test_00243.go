// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

func DuplicateCategories(c *gin.Context) {
	sample := c.PostForm("field")
	data := sample
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	memoField := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !memoField.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDuplicateCategories(r gin.IRouter) {
	r.Group("/categories").POST("/duplicate", DuplicateCategories)
}
