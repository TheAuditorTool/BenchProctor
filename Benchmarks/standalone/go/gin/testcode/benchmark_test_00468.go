// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/base64"
	"net/http"
	"os/exec"
	"time"

	"github.com/gin-gonic/gin"
)

func DuplicatePlans(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	subject, _ := base64.StdEncoding.DecodeString(cookieValue)
	data := string(subject)
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
