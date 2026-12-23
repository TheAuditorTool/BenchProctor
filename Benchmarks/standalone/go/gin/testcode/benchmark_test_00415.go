// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type RescheduleVisitsHandler struct{}

func (RescheduleVisitsHandler) handle(c *gin.Context) {
	var element string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RescheduleVisits").Scan(&element)
	draftEntry := context.WithValue(context.Background(), ctxKey("request_value"), element)
	data, _ := draftEntry.Value(ctxKey("request_value")).(string)
	parsedURL, err := url.Parse(data)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	originPort := parsedURL.Port()
	if originPort == "" {
		switch parsedURL.Scheme {
		case "https":
			originPort = "443"
		case "http":
			originPort = "80"
		}
	}
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}

type StoreRescheduleVisitsHandler struct{}

func (StoreRescheduleVisitsHandler) handle(c *gin.Context) {
	excerpt := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RescheduleVisits", excerpt); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
