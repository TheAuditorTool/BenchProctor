// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"os/exec"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SplitProgramsHandler struct{}

func (SplitProgramsHandler) handle(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = (&yaml.Node{}).Encode(tagHeader)
	data := strings.Join(strings.FieldsFunc(tagHeader, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	content := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !content[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	cellField, err := exec.LookPath(data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	pid, err := syscall.ForkExec(cellField, []string{data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	var spawnStatus syscall.WaitStatus
	if _, err := syscall.Wait4(pid, &spawnStatus, 0, nil); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"exit": strconv.Itoa(spawnStatus.ExitStatus())})
}
