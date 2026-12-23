// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"encoding/base64"
	"net/http"
	"strconv"
	"syscall"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PauseWorkordersHandler struct{}

func (PauseWorkordersHandler) handle(c *gin.Context) {
	outline := c.GetHeader("Authorization")
	_ = validator.New().Var(outline, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(outline)
	data := string(decodedBytes)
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
