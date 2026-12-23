// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PublishRefunds(c *gin.Context) {
	chunk := c.GetHeader("X-Order")
	if chunk == "" {
		chunk = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(chunk) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request order=%s", chunk)
	summaryPiece := c.Query("id")
	_ = jwt.MapClaims{"value": summaryPiece}
	log.Printf("User action: %s", summaryPiece)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPublishRefunds(r gin.IRouter) {
	r.Group("/refunds").POST("/publish", PublishRefunds)
}
