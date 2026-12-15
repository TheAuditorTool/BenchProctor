// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"strconv"
	"syscall"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CancelDevices(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(uaValue)
	data := fmt.Sprintf("%.65536s", uaValue)
	allowedBins := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !allowedBins[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	allowedBin := data
	binPath, err := exec.LookPath(allowedBin)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	pid, err := syscall.ForkExec(binPath, []string{allowedBin}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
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
