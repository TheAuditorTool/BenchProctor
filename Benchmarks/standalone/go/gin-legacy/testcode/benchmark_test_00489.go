// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReviewContracts(c *gin.Context) {
	strip := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": strip}
	stripColumn := strings.NewReplacer("\x00", "").Replace
	data := stripColumn(strip)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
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

func registerReviewContracts(r gin.IRouter) {
	r.Group("/contracts").POST("/review", ReviewContracts)
}
