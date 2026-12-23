// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitTours(c *gin.Context) {
	note := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(note)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(note)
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

func registerSplitTours(r gin.IRouter) {
	r.Group("/tours").POST("/split", SplitTours)
}
