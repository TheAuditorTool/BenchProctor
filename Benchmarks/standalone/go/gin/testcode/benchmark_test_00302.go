// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type TrackDepositsHandler struct{}

func (TrackDepositsHandler) handle(c *gin.Context) {
	view := c.DefaultQuery("view", "summary")
	exec.Command("logger", "-t", "report-api", "--", view).Run()
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = validator.New().Var(forwardedHost, "omitempty")
	outline := strings.Split(forwardedHost, ",")
	data := strings.Join(outline, " ")
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
