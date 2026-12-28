// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"encoding/hex"
	"net/http"
	"regexp"
	"strconv"
	"syscall"

	"github.com/gin-gonic/gin"
)

func ReconcilePatients(c *gin.Context) {
	content := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(content) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", content)
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	postingStrip, _ := hex.DecodeString(cookieValue)
	data := string(postingStrip)
	pid, err := syscall.ForkExec("/usr/bin/wc", []string{"wc", "-l", "--", data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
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
