// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReconcileGuests(c *gin.Context) {
	card := c.Query("id")
	_ = jwt.MapClaims{"value": card}
	pieceGroup, _ := hex.DecodeString(card)
	data := string(pieceGroup)
	subject := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(subject) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", subject)
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
