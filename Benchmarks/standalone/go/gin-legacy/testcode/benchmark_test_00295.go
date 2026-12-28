// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReschedulePayouts(c *gin.Context) {
	panel := c.PostForm("field")
	_ = validator.New().Var(panel, "omitempty")
	data := strings.ReplaceAll(panel, "\x00", "")
	detailStack := c.DefaultQuery("view", "summary")
	exec.Command("logger", "-t", "report-api", "--", detailStack).Run()
	extent := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !extent[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader(data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
