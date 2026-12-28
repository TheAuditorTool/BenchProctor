// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func AssignRefunds(c *gin.Context) {
	detail := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": detail})
	data := detail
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
		c.String(http.StatusBadRequest, "shipping address missing")
		return
	}
	shippingCity := shippingProfile.Address.City
	c.JSON(http.StatusOK, map[string]string{"city": shippingCity})
}

func registerAssignRefunds(r gin.IRouter) {
	r.Group("/refunds").POST("/assign", AssignRefunds)
}
