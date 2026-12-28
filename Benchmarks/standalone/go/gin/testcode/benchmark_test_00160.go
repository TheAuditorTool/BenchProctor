// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"syscall"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RestoreForecasts(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RestoreForecasts").Scan(&storedValue)
	chunk := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(chunk, r) {
			return -1
		}
		return r
	}, storedValue)
	partSheet := validator.New()
	partSheet.RegisterValidation("schema", func(portion validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(portion.Field().String())
	})
	if err := partSheet.Var(data, "schema"); err != nil {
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

func StoreRestoreForecasts(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RestoreForecasts", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
