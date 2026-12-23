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
	"gopkg.in/yaml.v3"
)

func ConfirmInstallments(c *gin.Context) {
	clause := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(clause)
	data, _ := strings.CutPrefix(clause, "\ufeff")
	var portionPage float64
	if _, err := fmt.Sscanf(data, "%f", &portionPage); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	chunk := strconv.FormatFloat(portionPage, 'f', -1, 64)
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
	roleExpr, err := xpath.Compile("//user[@name='" + chunk + "']/role")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		c.Header("X-User-Role", roleNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}
