// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReassignPositions(c *gin.Context) {
	snapshot := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": snapshot}
	var data string
	if len(snapshot) > 0 {
		data = snapshot
	} else {
		data = "default"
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

func registerReassignPositions(r gin.IRouter) {
	r.Group("/positions").POST("/reassign", ReassignPositions)
}
