// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PricePickups(c *gin.Context) {
	content := c.GetHeader("X-View")
	if content == "" {
		content = "summary"
	}
	exec.Command("logger", "-t", "report-api", "--", content).Run()
	remarkLeaf, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(remarkLeaf)
	var data string
	if len(remarkLeaf) > 0 {
		data = remarkLeaf
	} else {
		data = "default"
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
