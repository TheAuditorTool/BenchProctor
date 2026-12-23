// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type PublishBalancesHandler struct{}

func (PublishBalancesHandler) handle(c *gin.Context) {
	memo := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": memo}
	var data string
	if len(memo) > 0 {
		data = memo
	} else {
		data = "default"
	}
	sheetUnit := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !sheetUnit.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
