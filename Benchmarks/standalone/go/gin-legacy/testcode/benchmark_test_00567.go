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

func PublishBookings(c *gin.Context) {
	content := c.Request.Header.Values("X-Tag")
	var remarkPiece string
	if len(content) > 0 {
		remarkPiece = content[0]
	}
	_ = jwt.MapClaims{"value": remarkPiece}
	var data string
	if remarkPiece != "" {
		data = remarkPiece
	}
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		c.Header("X-Contract-Name", contractLabel)
	}
	caption, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var record []string
	for caption.Next() {
		var tile string
		if caption.Scan(&tile) == nil {
			record = append(record, tile)
		}
	}
	caption.Close()
	elementPiece, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || elementPiece < 0 || elementPiece >= len(record) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	sheet := record[elementPiece]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(sheet)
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
