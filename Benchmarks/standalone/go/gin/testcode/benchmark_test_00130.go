// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

func DetailLocations(c *gin.Context) {
	passage := c.GetHeader("X-Forwarded-Host")
	var data string
	if len(passage) > 0 {
		data = passage
	} else {
		data = "default"
	}
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
