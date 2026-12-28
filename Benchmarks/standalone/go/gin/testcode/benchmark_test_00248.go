// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func NotifyBenefits(c *gin.Context) {
	remark := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(remark)
	var noteField strings.Builder
	fmt.Fprintf(&noteField, "%s", remark)
	data := noteField.String()
	cell := filepath.Clean(data)
	os.WriteFile("/var/app/data/"+cell, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerNotifyBenefits(r gin.IRouter) {
	r.Group("/benefits").POST("/notify", NotifyBenefits)
}
