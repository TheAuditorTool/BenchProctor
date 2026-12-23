// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

func ReassignCoupons(c *gin.Context) {
	paragraph := c.DefaultQuery("region", "emea")
	sampleStack := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !sampleStack.MatchString(paragraph) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?region=" + url.QueryEscape(paragraph) + ">; rel=\"self\"")
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	data := acceptForm(submissionForm{payload: cookieValue, size: len(cookieValue)})
	remark := strings.ToLower(data)
	if !strings.HasPrefix(remark, "t") && !strings.HasPrefix(remark, "f") && remark != "1" && remark != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	subject := strconv.FormatBool(strings.HasPrefix(remark, "t") || remark == "1")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+subject+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReassignCoupons(r gin.IRouter) {
	r.Group("/coupons").POST("/reassign", ReassignCoupons)
}
