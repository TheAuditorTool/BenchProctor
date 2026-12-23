// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func EstimateCampaigns(c *gin.Context) {
	var posting struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&posting); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outlineRecord := posting.Payload
	_ = (&yaml.Node{}).Encode(outlineRecord)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(outlineRecord)[1]
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
		c.String(http.StatusBadRequest, "invalid profile")
		return
	}
	if shippingProfile.Address == nil {
		c.String(http.StatusBadRequest, "shipping address missing")
		return
	}
	shippingCity := shippingProfile.Address.City
	c.JSON(http.StatusOK, map[string]string{"city": shippingCity})
}
