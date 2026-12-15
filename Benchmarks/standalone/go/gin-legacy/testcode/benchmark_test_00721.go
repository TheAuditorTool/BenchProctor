// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RankProposals(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	_ = jwt.MapClaims{"value": uploadName}
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, uploadName)
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRankProposals(r gin.IRouter) {
	r.Group("/proposals").POST("/rank", RankProposals)
}
