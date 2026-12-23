// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"html/template"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func ReassignEstimates(c *gin.Context) {
	signoff := c.DefaultQuery("signoff", "Regards")
	signoffProcessed := html.EscapeString(signoff)
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	var portion string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReassignEstimates").Scan(&portion)
	data := strings.TrimFunc(portion, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}

func StoreReassignEstimates(c *gin.Context) {
	sectionStrip := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReassignEstimates", sectionStrip); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
