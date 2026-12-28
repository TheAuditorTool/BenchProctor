// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ListCredits(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ListCredits").Scan(&storedValue)
	data, _ := strings.CutPrefix(storedValue, "\ufeff")
	chunk := c.GetHeader("X-Utility")
	if chunk == "" {
		chunk = "ls"
	}
	remarkPage := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !remarkPage[chunk] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if content, err := exec.Command(chunk).Output(); err == nil {
		c.Header("X-Utility-Length", strconv.Itoa(len(content)))
	}
	note := validator.New()
	note.RegisterValidation("schema", func(summary validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(summary.Field().String())
	})
	if err := note.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}

func StoreListCredits(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ListCredits", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
