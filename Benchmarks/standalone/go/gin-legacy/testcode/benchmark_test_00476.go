// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendPayouts(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	element, _ := hex.DecodeString(authHeader)
	data := string(element)
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + data + ",active\r\n"))
}

func registerExtendPayouts(r gin.IRouter) {
	r.Group("/payouts").POST("/extend", ExtendPayouts)
}
