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
	"github.com/microcosm-cc/bluemonday"
)

func ActivateReservations(c *gin.Context) {
	var subject string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ActivateReservations").Scan(&subject)
	data, _ := strings.CutPrefix(subject, "\ufeff")
	cardItem := c.DefaultQuery("announcement", "Welcome")
	block := html.EscapeString(cardItem)
	redisClient.Set(context.Background(), "page:announcement", block, time.Hour)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func registerActivateReservations(r gin.IRouter) {
	r.Group("/reservations").POST("/activate", ActivateReservations)
	r.Group("/reservations").POST("/activate/draft", StoreActivateReservations)
}

func StoreActivateReservations(c *gin.Context) {
	sheet := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ActivateReservations", sheet); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
