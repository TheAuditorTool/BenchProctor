// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"os/exec"
	"regexp"
	"time"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00062(c *gin.Context) {
	userID := c.Query("id")
	data, _ := url.QueryUnescape(userID)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	processed := data
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+processed+"'))")
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
