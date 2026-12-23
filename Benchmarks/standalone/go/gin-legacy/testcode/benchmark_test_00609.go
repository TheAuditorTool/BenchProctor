// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"os/exec"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func SubmitRentals(c *gin.Context) {
	posting := c.GetHeader("Referer")
	data := strings.Join(strings.FieldsFunc(posting, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	pageRow := c.GetHeader("X-Channel")
	if pageRow == "" {
		pageRow = "retail"
	}
	exec.Command("logger", "-t", "report-api", "--", pageRow).Run()
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}

func registerSubmitRentals(r gin.IRouter) {
	r.Group("/rentals").POST("/submit", SubmitRentals)
}
