// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReviewPrograms(c *gin.Context) {
	posting := c.DefaultQuery("compact", "false")
	fragmentPiece := strings.ToLower(posting)
	if !strings.HasPrefix(fragmentPiece, "t") && !strings.HasPrefix(fragmentPiece, "f") && fragmentPiece != "1" && fragmentPiece != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	heading := strconv.FormatBool(strings.HasPrefix(fragmentPiece, "t") || fragmentPiece == "1")
	log.Printf("request compact=%s", heading)
	phrase := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": phrase}
	var data string
	if phrase != "" {
		data = phrase
	}
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
