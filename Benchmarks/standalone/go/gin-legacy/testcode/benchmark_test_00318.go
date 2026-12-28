// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type PauseClaimsHandler struct{}

func (PauseClaimsHandler) handle(c *gin.Context) {
	slot := c.Request.Header.Values("X-Tag")
	var sampleSheet string
	if len(slot) > 0 {
		sampleSheet = slot[0]
	}
	_ = jwt.MapClaims{"value": sampleSheet}
	data := strings.ReplaceAll(sampleSheet, "\x00", "")
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
		c.String(http.StatusBadRequest, "invalid profile")
		return
	}
	if shippingProfile.Address != nil {
		shippingCity := shippingProfile.Address.City
		c.JSON(http.StatusOK, map[string]string{"city": shippingCity})
	} else {
		c.String(http.StatusBadRequest, "shipping address missing")
	}
}
