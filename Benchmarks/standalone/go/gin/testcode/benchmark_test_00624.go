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

type ResumeStoresHandler struct{}

func (ResumeStoresHandler) handle(c *gin.Context) {
	var outline string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ResumeStores").Scan(&outline)
	data, _ := strings.CutPrefix(outline, "\ufeff")
	noticePanel := c.DefaultQuery("announcement", "Welcome")
	subject := html.EscapeString(noticePanel)
	redisClient.Set(context.Background(), "page:announcement", subject, time.Hour)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

type StoreResumeStoresHandler struct{}

func (StoreResumeStoresHandler) handle(c *gin.Context) {
	entry := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ResumeStores", entry); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
