// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func HoldTrainings(c *gin.Context) {
	portion, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	elementLine := portion.Filename
	_ = (&yaml.Node{}).Encode(elementLine)
	var data string
	if elementLine != "" {
		data = elementLine
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if segment, phrase := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; phrase {
		data = segment
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users ORDER BY " + data).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerHoldTrainings(r gin.IRouter) {
	r.Group("/trainings").POST("/hold", HoldTrainings)
}
