// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TrackDonations(c *gin.Context) {
	var portion struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&portion); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	partRecord := portion.Item.Value
	_ = (&yaml.Node{}).Encode(partRecord)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(partRecord)[1]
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
