// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func HoldWishlists(c *gin.Context) {
	field := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": field}
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, field)
	snapshotBlock := c.DefaultQuery("view", "summary")
	tile := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !tile.MatchString(snapshotBlock) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", snapshotBlock)
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
