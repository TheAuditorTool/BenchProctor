// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RateDeliveries(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	data := fmt.Sprintf("%.65536s", multipartValue)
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
