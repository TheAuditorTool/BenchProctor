// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SettleSeasons(c *gin.Context) {
	piece := c.GetHeader("X-View")
	if piece == "" {
		piece = "summary"
	}
	outlineStrip := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !outlineStrip.MatchString(piece) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(piece) + ">; rel=\"self\"")
	tile := c.Param("id")
	_ = (&yaml.Node{}).Encode(tile)
	data := tile
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	excerpt := strings.ToLower(data)
	if !strings.HasPrefix(excerpt, "t") && !strings.HasPrefix(excerpt, "f") && excerpt != "1" && excerpt != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	column := strconv.FormatBool(strings.HasPrefix(excerpt, "t") || excerpt == "1")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", column))
	c.JSON(200, gin.H{"code": "OK"})
}
