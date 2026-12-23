// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReviewPayments(c *gin.Context) {
	memo := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(memo)
	var data string
	if memo != "" {
		data = memo
	}
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}

func registerReviewPayments(r gin.IRouter) {
	r.Group("/payments").POST("/review", ReviewPayments)
}
