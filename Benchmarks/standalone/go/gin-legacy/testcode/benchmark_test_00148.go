// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CloseGrants(c *gin.Context) {
	phrase := c.DefaultQuery("compact", "false")
	portionUnit := strings.ToLower(phrase)
	if !strings.HasPrefix(portionUnit, "t") && !strings.HasPrefix(portionUnit, "f") && portionUnit != "1" && portionUnit != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	portion := strconv.FormatBool(strings.HasPrefix(portionUnit, "t") || portionUnit == "1")
	log.Printf("request compact=%s", portion)
	remark := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": remark}
	var data string
	if remark != "" {
		data = remark
	}
	var draft float64
	if _, err := fmt.Sscanf(data, "%f", &draft); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	panelLot := strconv.FormatFloat(draft, 'f', -1, 64)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", panelLot, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
