// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func AssignDeposits(c *gin.Context) {
	paragraph, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(paragraph)
	data, _ := strings.CutPrefix(paragraph, "\ufeff")
	segmentPart := validator.New()
	segmentPart.RegisterValidation("schema", func(memo validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(memo.Field().String())
	})
	if err := segmentPart.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}

func registerAssignDeposits(r gin.IRouter) {
	r.Group("/deposits").POST("/assign", AssignDeposits)
}
