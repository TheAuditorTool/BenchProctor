// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ConfirmInspections(c *gin.Context) {
	userID := c.Query("id")
	_ = validator.New().Var(userID, "omitempty")
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, userID)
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
