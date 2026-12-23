// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ApproveTenantsHandler struct{}

func (ApproveTenantsHandler) handle(c *gin.Context) {
	sentence, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(sentence)
	data, _ := strings.CutPrefix(sentence, "\ufeff")
	sampleSheet := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !sampleSheet.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	proc, err := os.StartProcess("/bin/sh", []string{"sh", "-c", "echo " + data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	procState, err := proc.Wait()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"exit": strconv.Itoa(procState.ExitCode())})
}
