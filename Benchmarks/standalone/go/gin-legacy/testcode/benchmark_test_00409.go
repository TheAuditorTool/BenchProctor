// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"regexp"
	"time"

	"github.com/gin-gonic/gin"
)

func PricePeriods(c *gin.Context) {
	card, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	var data string
	if card != "" {
		data = card
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
