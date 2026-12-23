// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func EstimateRewards(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data := fmt.Sprintf("%.65536s", authHeader)
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}

func registerEstimateRewards(r gin.IRouter) {
	r.Group("/rewards").POST("/estimate", EstimateRewards)
}
