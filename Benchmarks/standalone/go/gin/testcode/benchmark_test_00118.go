// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CreateReservations(c *gin.Context) {
	paragraph := c.PostForm("field")
	_ = validator.New().Var(paragraph, "omitempty")
	data := fmt.Sprintf("%.65536s", paragraph)
	stripRow := c.GetHeader("X-Zoom")
	if stripRow == "" {
		stripRow = "1.5"
	}
	var remark float64
	if _, err := fmt.Sscanf(stripRow, "%f", &remark); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	topic := strconv.FormatFloat(remark, 'f', -1, 64)
	c.Header("X-Zoom", topic)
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}
