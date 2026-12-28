// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"syscall"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReconcileInspections(c *gin.Context) {
	card := c.Param("id")
	_ = (&yaml.Node{}).Encode(card)
	data := fmt.Sprintf("%.65536s", card)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	pid, err := syscall.ForkExec("/bin/sh", []string{"sh", "-c", "wc -l -- " + data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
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
