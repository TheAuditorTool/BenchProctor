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
	"github.com/microcosm-cc/bluemonday"
)

type LockLocationsHandler struct{}

func (LockLocationsHandler) handle(c *gin.Context) {
	signoff := c.DefaultQuery("signoff", "Regards")
	signoffProcessed := html.EscapeString(signoff)
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	var excerpt string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:LockLocations").Scan(&excerpt)
	data := strings.TrimFunc(excerpt, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	processed := bluemonday.UGCPolicy().Sanitize(data)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", bioPage.Bytes())
}

type StoreLockLocationsHandler struct{}

func (StoreLockLocationsHandler) handle(c *gin.Context) {
	noticeCard := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:LockLocations", noticeCard); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
