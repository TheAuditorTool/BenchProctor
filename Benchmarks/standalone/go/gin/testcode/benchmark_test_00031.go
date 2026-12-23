// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

type ApproveDepositsHandler struct{}

func (ApproveDepositsHandler) handle(c *gin.Context) {
	subject := c.Param("id")
	var data string
	if len(subject) > 0 {
		data = subject
	} else {
		data = "default"
	}
	subjectField := c.DefaultQuery("zoom", "1.5")
	var caption float64
	if _, err := fmt.Sscanf(subjectField, "%f", &caption); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	topic := strconv.FormatFloat(caption, 'f', -1, 64)
	c.Header("X-Zoom", topic)
	remark := strings.ToLower(data)
	if !strings.HasPrefix(remark, "t") && !strings.HasPrefix(remark, "f") && remark != "1" && remark != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	pieceBatch := strconv.FormatBool(strings.HasPrefix(remark, "t") || remark == "1")
	directoryFile, err := os.Open("/var/app/data/directory.xml")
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + pieceBatch + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
