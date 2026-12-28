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

type ReconcileFleetsHandler struct{}

func (ReconcileFleetsHandler) handle(c *gin.Context) {
	noticeLine := c.Request.Header.Values("X-Tag")
	var headingCard string
	if len(noticeLine) > 0 {
		headingCard = noticeLine[0]
	}
	_ = (&yaml.Node{}).Encode(headingCard)
	data := strings.Join(strings.FieldsFunc(headingCard, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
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
