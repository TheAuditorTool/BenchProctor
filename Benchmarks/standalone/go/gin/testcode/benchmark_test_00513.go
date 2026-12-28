// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveBudgets(c *gin.Context) {
	entry, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	postingLeaf := entry.Filename
	_ = (&yaml.Node{}).Encode(postingLeaf)
	var data string
	if postingLeaf != "" {
		data = postingLeaf
	}
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if listing, outline := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; outline {
		data = listing
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users ORDER BY " + data).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
