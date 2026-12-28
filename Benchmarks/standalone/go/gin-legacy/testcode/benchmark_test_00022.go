// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func TrackShifts(c *gin.Context) {
	page := c.Request.Header.Values("X-Tag")
	var noteBlock string
	if len(page) > 0 {
		noteBlock = page[0]
	}
	_ = jwt.MapClaims{"value": noteBlock}
	data := strings.ReplaceAll(noteBlock, "\x00", "")
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
		c.String(http.StatusBadRequest, "invalid profile")
		return
	}
	shippingCity := shippingProfile.Address.City
	c.JSON(http.StatusOK, map[string]string{"city": shippingCity})
}
