// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SettleDeliveries(c *gin.Context) {
	var part struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&part)
	excerptCard := part.Variables["input"]
	_ = (&yaml.Node{}).Encode(excerptCard)
	var cell strings.Builder
	fmt.Fprintf(&cell, "%s", excerptCard)
	data := cell.String()
	c.Writer.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSettleDeliveries(r gin.IRouter) {
	r.Group("/deliveries").POST("/settle", SettleDeliveries)
}
