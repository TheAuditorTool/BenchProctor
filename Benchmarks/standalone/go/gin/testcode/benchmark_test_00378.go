// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"encoding/base64"
	"net/http"
	"regexp"
	"strconv"
	"syscall"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ConfirmDepartments(c *gin.Context) {
	block := c.GetHeader("Authorization")
	_ = validator.New().Var(block, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(block)
	data := string(decodedBytes)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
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
