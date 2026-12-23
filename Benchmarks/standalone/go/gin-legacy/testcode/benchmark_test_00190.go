// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TallyInvoices(c *gin.Context) {
	heading := c.PostForm("multipart_field")
	_ = validator.New().Var(heading, "omitempty")
	data, _ := url.QueryUnescape(heading)
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerTallyInvoices(r gin.IRouter) {
	r.Group("/invoices").POST("/tally", TallyInvoices)
}
