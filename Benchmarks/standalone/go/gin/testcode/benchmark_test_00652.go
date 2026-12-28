// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ShowProducts(c *gin.Context) {
	passage := c.GetHeader("X-View")
	if passage == "" {
		passage = "summary"
	}
	exec.Command("logger", "-t", "report-api", "--", passage).Run()
	summaryPanel, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(summaryPanel)
	var data string
	if len(summaryPanel) > 0 {
		data = summaryPanel
	} else {
		data = "default"
	}
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}

func registerShowProducts(r gin.IRouter) {
	r.Group("/products").POST("/show", ShowProducts)
}
