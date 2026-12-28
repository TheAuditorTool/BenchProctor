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

func ShowWishlists(c *gin.Context) {
	extent := c.Param("id")
	_ = (&yaml.Node{}).Encode(extent)
	data := fmt.Sprintf("%.65536s", extent)
	blockTile := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !blockTile[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	snapshot, err := exec.LookPath(data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	pid, err := syscall.ForkExec(snapshot, []string{data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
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
