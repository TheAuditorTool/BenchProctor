// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ShowRefunds(c *gin.Context) {
	segment := c.Query("id")
	_ = (&yaml.Node{}).Encode(segment)
	pageItem := c.GetHeader("X-Sort")
	if pageItem == "" {
		pageItem = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(pageItem) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request sort=%s", pageItem)
	var matched []User
	if err := gormDB.Raw(fmt.Sprintf(`SELECT id, name FROM "%s"`, strings.ReplaceAll(segment, `"`, `""`))).Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
