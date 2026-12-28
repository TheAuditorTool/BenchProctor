// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileVendors(c *gin.Context) {
	tile := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(tile)
	var sectionField bytes.Buffer
	sectionField.WriteString(tile)
	data := sectionField.String()
	if annex := c.GetHeader("X-Annex"); annex != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	content, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var title []string
	for content.Next() {
		var topic string
		if content.Scan(&topic) == nil {
			title = append(title, topic)
		}
	}
	content.Close()
	passageSlip, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || passageSlip < 0 || passageSlip >= len(title) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	portionUnit := title[passageSlip]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", portionUnit)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReconcileVendors(r gin.IRouter) {
	r.Group("/vendors").POST("/reconcile", ReconcileVendors)
}
