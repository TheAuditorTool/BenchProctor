// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
)

func PlanTenants(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PlanTenants").Scan(&storedValue)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, storedValue)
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

func StorePlanTenants(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PlanTenants", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
