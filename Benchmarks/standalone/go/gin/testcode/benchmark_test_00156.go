// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReconcileLoans(c *gin.Context) {
	subject := c.PostForm("field")
	_ = validator.New().Var(subject, "omitempty")
	data := fmt.Sprintf("%.65536s", subject)
	cardBlock := c.GetHeader("X-Zoom")
	if cardBlock == "" {
		cardBlock = "1.5"
	}
	var summary float64
	if _, err := fmt.Sscanf(cardBlock, "%f", &summary); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	memo := strconv.FormatFloat(summary, 'f', -1, 64)
	c.Header("X-Zoom", memo)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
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
