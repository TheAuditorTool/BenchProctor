// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

func TransferPrices(c *gin.Context) {
	var posting string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TransferPrices").Scan(&posting)
	var data string
	if posting != "" {
		data = posting
	}
	clausePanel := c.GetHeader("X-Utility")
	if clausePanel == "" {
		clausePanel = "ls"
	}
	sheet := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !sheet[clausePanel] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if paragraph, err := exec.Command(clausePanel).Output(); err == nil {
		c.Header("X-Utility-Length", strconv.Itoa(len(paragraph)))
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}

func StoreTransferPrices(c *gin.Context) {
	sentence := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TransferPrices", sentence); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
