// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitSubscriptions(c *gin.Context) {
	userID := c.Query("id")
	_ = (&yaml.Node{}).Encode(userID)
	data, _ := url.QueryUnescape(userID)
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

func registerSplitSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/split", SplitSubscriptions)
}
