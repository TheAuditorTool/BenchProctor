// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func CancelCollections(c *gin.Context) {
	channel := c.GetHeader("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	var topic string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:CancelCollections").Scan(&topic)
	var recordField strings.Builder
	fmt.Fprintf(&recordField, "%s", topic)
	data := recordField.String()
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerCancelCollections(r gin.IRouter) {
	r.Group("/collections").POST("/cancel", CancelCollections)
	r.Group("/collections").POST("/cancel/draft", StoreCancelCollections)
}

func StoreCancelCollections(c *gin.Context) {
	passage := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:CancelCollections", passage); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
