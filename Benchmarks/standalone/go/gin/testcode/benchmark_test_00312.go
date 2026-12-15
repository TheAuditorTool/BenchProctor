// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"net/url"
	"strconv"
	"syscall"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type DuplicateCreditsHandler struct{}

func (DuplicateCreditsHandler) handle(c *gin.Context) {
	userID := c.Query("id")
	_ = validator.New().Var(userID, "omitempty")
	data, _ := url.QueryUnescape(userID)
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
