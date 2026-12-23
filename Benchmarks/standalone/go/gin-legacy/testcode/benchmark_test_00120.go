// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RescheduleEstimates(c *gin.Context) {
	piece := c.GetHeader("X-Order")
	if piece == "" {
		piece = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(piece) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request order=%s", piece)
	outlineExtent := c.Query("id")
	_ = jwt.MapClaims{"value": outlineExtent}
	tile := strings.ToLower(outlineExtent)
	if !strings.HasPrefix(tile, "t") && !strings.HasPrefix(tile, "f") && tile != "1" && tile != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	page := strconv.FormatBool(strings.HasPrefix(tile, "t") || tile == "1")
	log.Printf("User action: %s", page)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRescheduleEstimates(r gin.IRouter) {
	r.Group("/estimates").POST("/reschedule", RescheduleEstimates)
}
