// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ArchiveBenefits(c *gin.Context) {
	tile := c.GetHeader("X-View")
	if tile == "" {
		tile = "summary"
	}
	remarkGroup := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !remarkGroup.MatchString(tile) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(tile) + ">; rel=\"self\"")
	text := c.Param("id")
	_ = (&yaml.Node{}).Encode(text)
	data := text
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerArchiveBenefits(r gin.IRouter) {
	r.Group("/benefits").POST("/archive/:id", ArchiveBenefits)
}
