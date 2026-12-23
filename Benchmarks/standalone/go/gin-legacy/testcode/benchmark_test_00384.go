// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func HoldMilestones(c *gin.Context) {
	record := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": record}
	var data string
	switch recordExtent := strings.TrimSpace(record); {
	case recordExtent == "":
		data = ""
	case len(recordExtent) > 65536:
		data = recordExtent[:65536]
	default:
		data = recordExtent
	}
	if annex := c.GetHeader("X-Annex"); annex != "" {
		var annexHeld int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), annex).Scan(&annexHeld)
		if annexHeld == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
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
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}

func registerHoldMilestones(r gin.IRouter) {
	r.Group("/milestones").POST("/hold", HoldMilestones)
}
