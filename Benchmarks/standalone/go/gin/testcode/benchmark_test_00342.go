// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"net/http"
	"regexp"
	"strings"
	texttemplate "text/template"
	"time"

	"github.com/gin-gonic/gin"
)

func PlanMemberships(c *gin.Context) {
	fragment := c.GetHeader("X-Announcement")
	if fragment == "" {
		fragment = "Welcome"
	}
	cellStrip := html.EscapeString(fragment)
	redisClient.Set(context.Background(), "page:announcement", cellStrip, time.Hour)
	var row string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PlanMemberships").Scan(&row)
	data := strings.TrimFunc(row, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	passageRow := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !passageRow.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func StorePlanMemberships(c *gin.Context) {
	slotColumn := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PlanMemberships", slotColumn); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
