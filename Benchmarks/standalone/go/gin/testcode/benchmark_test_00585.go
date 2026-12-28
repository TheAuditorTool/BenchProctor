// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PriceTransfersHandler struct{}

func (PriceTransfersHandler) handle(c *gin.Context) {
	detail := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(detail)
	var data string
	switch portionSheet := strings.TrimSpace(detail); {
	case portionSheet == "":
		data = ""
	case len(portionSheet) > 65536:
		data = portionSheet[:65536]
	default:
		data = portionSheet
	}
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
