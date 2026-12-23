// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateOrders(c *gin.Context) {
	paragraph := c.GetHeader("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": paragraph})
	data := strings.Join(strings.FieldsFunc(paragraph, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	headingUnit := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(headingUnit) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Order", headingUnit)
	subject := strings.ToLower(data)
	if !strings.HasPrefix(subject, "t") && !strings.HasPrefix(subject, "f") && subject != "1" && subject != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	memo := strconv.FormatBool(strings.HasPrefix(subject, "t") || subject == "1")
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
	roleExpr, err := xpath.Compile("//user[@name='" + memo + "']/role")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		c.Header("X-User-Role", roleNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDuplicateOrders(r gin.IRouter) {
	r.Group("/orders").POST("/duplicate", DuplicateOrders)
}
