// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignVehicles(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(cookieValue)
	decodedBytes, _ := base64.StdEncoding.DecodeString(cookieValue)
	data := string(decodedBytes)
	var orderTotal int32
	for _, field := range strings.Split(data, ",") {
		var lineQty int32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		if lineQty < 0 {
			c.String(http.StatusBadRequest, "quantity out of range")
			return
		}
		orderTotal += lineQty
	}
	c.JSON(http.StatusOK, map[string]int32{"order_total": orderTotal})
}
