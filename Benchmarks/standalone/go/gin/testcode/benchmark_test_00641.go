// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SplitDispatches(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	data := strings.Join(strings.FieldsFunc(acceptValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	pid, err := syscall.ForkExec("/bin/sh", []string{"sh", "-c", "wc -l -- " + processed}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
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

func registerSplitDispatches(r gin.IRouter) {
	r.Group("/dispatches").POST("/split", SplitDispatches)
}
