// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"regexp"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

func RankBadges(c *gin.Context) {
	var sentence string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RankBadges").Scan(&sentence)
	var data string
	if sentence != "" {
		data = sentence
	}
	cellUnit := c.GetHeader("X-Utility")
	if cellUnit == "" {
		cellUnit = "ls"
	}
	item := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !item[cellUnit] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if paragraph, err := exec.Command(cellUnit).Output(); err == nil {
		c.Header("X-Utility-Length", strconv.Itoa(len(paragraph)))
	}
	posting := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !posting.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}

func StoreRankBadges(c *gin.Context) {
	entryUnit := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RankBadges", entryUnit); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
