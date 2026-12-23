// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
)

func PinAgreements(c *gin.Context) {
	var section string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PinAgreements").Scan(&section)
	data := strings.TrimFunc(section, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}

func registerPinAgreements(r gin.IRouter) {
	r.Group("/agreements").POST("/pin", PinAgreements)
	r.Group("/agreements").POST("/pin/draft", StorePinAgreements)
}

func StorePinAgreements(c *gin.Context) {
	headingCard := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PinAgreements", headingCard); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
