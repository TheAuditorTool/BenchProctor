// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SubmitProjects(c *gin.Context) {
	pathValue := c.Param("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	data := strings.ReplaceAll(pathValue, "\x00", "")
	allowedBins := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !allowedBins[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	allowedBin := data
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader(allowedBin + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}

func registerSubmitProjects(r gin.IRouter) {
	r.Group("/projects").POST("/submit/:id", SubmitProjects)
}
