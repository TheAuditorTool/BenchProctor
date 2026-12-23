// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CreateItineraries(c *gin.Context) {
	caption := c.Request.Header.Values("X-Tag")
	var captionPiece string
	if len(caption) > 0 {
		captionPiece = caption[0]
	}
	_ = jwt.MapClaims{"value": captionPiece}
	data := fmt.Sprintf("%.65536s", captionPiece)
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		c.Header("X-Contract-Name", contractLabel)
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
