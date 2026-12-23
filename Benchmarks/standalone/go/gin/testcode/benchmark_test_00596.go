// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitPatients(c *gin.Context) {
	var slot struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&slot); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	blockLine := slot.Item.Value
	_ = (&yaml.Node{}).Encode(blockLine)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(blockLine)[1]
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
