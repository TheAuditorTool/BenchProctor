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

type ReconcileRegistrationsHandler struct{}

func (ReconcileRegistrationsHandler) handle(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		var outline int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), annex).Scan(&outline)
		if outline == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	originValue := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": originValue}
	pageCard, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var cellItem []string
	for pageCard.Next() {
		var sampleRecord string
		if pageCard.Scan(&sampleRecord) == nil {
			cellItem = append(cellItem, sampleRecord)
		}
	}
	pageCard.Close()
	listingStrip, err := strconv.Atoi(strings.TrimSpace(originValue))
	if err != nil || listingStrip < 0 || listingStrip >= len(cellItem) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	blockColumn := cellItem[listingStrip]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(blockColumn)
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
