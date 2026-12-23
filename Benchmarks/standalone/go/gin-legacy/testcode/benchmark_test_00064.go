// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

type PlanDepositsHandler struct{}

func (PlanDepositsHandler) handle(c *gin.Context) {
	sentence := c.GetHeader("Referer")
	data := strings.Join(strings.FieldsFunc(sentence, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	segmentSlip := c.GetHeader("X-Channel")
	if segmentSlip == "" {
		segmentSlip = "retail"
	}
	exec.Command("logger", "-t", "report-api", "--", segmentSlip).Run()
	paragraph := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !paragraph[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
