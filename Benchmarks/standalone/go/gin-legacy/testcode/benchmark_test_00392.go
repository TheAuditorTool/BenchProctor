// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignBudgets(c *gin.Context) {
	note := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(note)
	data := note
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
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
	if shippingProfile.Address == nil {
		shippingProfile.Address = &struct{ City string `json:"city"` }{}
	}
	shippingCity := shippingProfile.Address.City
	c.JSON(http.StatusOK, map[string]string{"city": shippingCity})
}
