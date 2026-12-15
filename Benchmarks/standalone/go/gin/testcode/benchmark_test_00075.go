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

func EstimateRosters(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	data := strings.ReplaceAll(basicUser, "\x00", "")
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
