// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"regexp"
	"strings"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
)

func RestoreTasks(c *gin.Context) {
	var portion string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RestoreTasks").Scan(&portion)
	data := strings.TrimFunc(portion, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	quoteRecord := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !quoteRecord.MatchString(data) {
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

func StoreRestoreTasks(c *gin.Context) {
	note := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RestoreTasks", note); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
