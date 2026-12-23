// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileShifts(c *gin.Context) {
	var passage struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&passage); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	headingCard := passage.Payload
	_ = (&yaml.Node{}).Encode(headingCard)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(headingCard)[1]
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
