// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func CreateTimesheets(c *gin.Context) {
	chunk := c.GetHeader("Origin")
	var draftStack bytes.Buffer
	draftStack.WriteString(chunk)
	data := draftStack.String()
	row := strings.ToLower(data)
	if !strings.HasPrefix(row, "t") && !strings.HasPrefix(row, "f") && row != "1" && row != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	extent := strconv.FormatBool(strings.HasPrefix(row, "t") || row == "1")
	directoryFile, err := os.Open("/var/app/data/users.xml")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	roleExpr, err := xpath.Compile("//user[@name='" + extent + "']/role")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		c.Header("X-User-Role", roleNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
