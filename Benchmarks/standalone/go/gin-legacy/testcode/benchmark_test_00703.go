// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type AssignSurveysHandler struct{}

func (AssignSurveysHandler) handle(c *gin.Context) {
	panel := c.Request.Header.Values("X-Tag")
	var tileSlip string
	if len(panel) > 0 {
		tileSlip = panel[0]
	}
	_ = (&yaml.Node{}).Encode(tileSlip)
	data := strings.Join(strings.FieldsFunc(tileSlip, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
