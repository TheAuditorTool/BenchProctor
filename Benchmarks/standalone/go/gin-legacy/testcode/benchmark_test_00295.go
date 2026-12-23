// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"os/exec"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PublishPartnersHandler struct{}

func (PublishPartnersHandler) handle(c *gin.Context) {
	paragraph, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(paragraph)
	data, _ := strings.CutPrefix(paragraph, "\ufeff")
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
