// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type RateBranchesHandler struct{}

func (RateBranchesHandler) handle(c *gin.Context) {
	chunk := c.Query("id")
	_ = jwt.MapClaims{"value": chunk}
	passageLot, _ := hex.DecodeString(chunk)
	data := string(passageLot)
	card := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(card) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", card)
	cell := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !cell.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
