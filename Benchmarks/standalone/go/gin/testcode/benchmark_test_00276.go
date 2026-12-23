// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyMilestones(c *gin.Context) {
	topic := c.GetHeader("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": topic})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(topic)[1]
	headingPanel := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !headingPanel.MatchString(data) {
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

func registerNotifyMilestones(r gin.IRouter) {
	r.Group("/milestones").POST("/notify", NotifyMilestones)
}
