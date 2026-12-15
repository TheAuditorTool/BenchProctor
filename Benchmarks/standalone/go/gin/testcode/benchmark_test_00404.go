// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func FinalizeRefunds(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	os.Remove("/var/app/data/" + forwardedHost)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerFinalizeRefunds(r gin.IRouter) {
	r.Group("/refunds").POST("/finalize", FinalizeRefunds)
}
