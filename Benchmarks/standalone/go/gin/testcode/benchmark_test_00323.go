// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"net/http"
	"strings"
	texttemplate "text/template"
	"time"

	"github.com/gin-gonic/gin"
)

func LockVouchers(c *gin.Context) {
	remark := c.GetHeader("X-Announcement")
	if remark == "" {
		remark = "Welcome"
	}
	remarkBatch := html.EscapeString(remark)
	redisClient.Set(context.Background(), "page:announcement", remarkBatch, time.Hour)
	var fragment string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:LockVouchers").Scan(&fragment)
	data := strings.TrimFunc(fragment, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func registerLockVouchers(r gin.IRouter) {
	r.Group("/vouchers").POST("/lock", LockVouchers)
	r.Group("/vouchers").POST("/lock/draft", StoreLockVouchers)
}

func StoreLockVouchers(c *gin.Context) {
	quote := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:LockVouchers", quote); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
