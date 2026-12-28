// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

type PausePricesHandler struct{}

func (PausePricesHandler) handle(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PausePrices").Scan(&storedValue)
	data, _ := strings.CutPrefix(storedValue, "\ufeff")
	passage := c.GetHeader("X-Utility")
	if passage == "" {
		passage = "ls"
	}
	fragmentPanel := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !fragmentPanel[passage] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if summary, err := exec.Command(passage).Output(); err == nil {
		c.Header("X-Utility-Length", strconv.Itoa(len(summary)))
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}

type StorePausePricesHandler struct{}

func (StorePausePricesHandler) handle(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PausePrices", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
