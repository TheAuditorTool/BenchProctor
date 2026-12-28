// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DetailPromotions(c *gin.Context) {
	topic := c.PostForm("field")
	_ = validator.New().Var(topic, "omitempty")
	data := strings.ReplaceAll(topic, "\x00", "")
	textEntry := c.DefaultQuery("view", "summary")
	exec.Command("logger", "-t", "report-api", "--", textEntry).Run()
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
