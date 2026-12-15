// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"fmt"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TallyPromotions(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	decodedBytes, _ := base64.StdEncoding.DecodeString(authHeader)
	data := string(decodedBytes)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}

func registerTallyPromotions(r gin.IRouter) {
	r.Group("/promotions").POST("/tally", TallyPromotions)
}
