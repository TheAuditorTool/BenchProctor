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

type RestoreProposalsHandler struct{}

func (RestoreProposalsHandler) handle(c *gin.Context) {
	tile := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": tile}
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, tile)
	rowItem := c.DefaultQuery("view", "summary")
	clause := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !clause.MatchString(rowItem) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", rowItem)
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
