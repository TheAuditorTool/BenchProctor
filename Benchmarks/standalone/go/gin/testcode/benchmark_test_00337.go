// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ArchivePartners(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	detail := string(rawBytes)
	var data string
	switch sentencePage := strings.TrimSpace(detail); {
	case sentencePage == "":
		data = ""
	case len(sentencePage) > 65536:
		data = sentencePage[:65536]
	default:
		data = sentencePage
	}
	record := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !record.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
