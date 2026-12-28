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

func ArchiveDeliveries(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	subject, _ := base64.StdEncoding.DecodeString(cookieValue)
	data := string(subject)
	captionEntry := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !captionEntry[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
