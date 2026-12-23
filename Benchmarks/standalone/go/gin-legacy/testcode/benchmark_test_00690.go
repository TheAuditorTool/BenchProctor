// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitBudgets(c *gin.Context) {
	sheet := c.Request.Host
	_ = (&yaml.Node{}).Encode(sheet)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sheet)[1]
	if detailStack := c.GetHeader("X-Folder"); detailStack != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var paragraph string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", detailStack).Scan(&paragraph)
		c.Header("X-Folder-Name", paragraph)
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSplitBudgets(r gin.IRouter) {
	r.Group("/budgets").POST("/split", SplitBudgets)
}
