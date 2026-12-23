// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func RankOrders(c *gin.Context) {
	column := c.DefaultQuery("threshold", "0.5")
	var tileStack float64
	if _, err := fmt.Sscanf(column, "%f", &tileStack); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	clause := strconv.FormatFloat(tileStack, 'f', -1, 64)
	c.Header("Link", "</reports?threshold=" + url.QueryEscape(clause) + ">; rel=\"self\"")
	outline := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": outline}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(outline)[1]
	chunk := validator.New()
	chunk.RegisterValidation("schema", func(listingUnit validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$").MatchString(listingUnit.Field().String())
	})
	if err := chunk.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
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
	memberExpr, err := xpath.CompileWithNS("//dir:member[@uid='" + data + "']/dir:team", map[string]string{"dir": "urn:example:directory"})
	if err != nil {
		c.String(http.StatusBadRequest, "invalid member id")
		return
	}
	if teamNode := xmlquery.QuerySelector(xmlDoc, memberExpr); teamNode != nil {
		c.Header("X-Member-Team", teamNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRankOrders(r gin.IRouter) {
	r.Group("/orders").POST("/rank", RankOrders)
}
