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
	"github.com/go-playground/validator/v10"
)

func UnlockPartners(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = validator.New().Var(forwardedHost, "omitempty")
	data := fmt.Sprintf("%.65536s", forwardedHost)
	subject := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !subject.MatchString(data) {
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
