// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RankEvents(c *gin.Context) {
	page := c.Param("id")
	_ = (&yaml.Node{}).Encode(page)
	panelColumn := strings.Split(page, ",")
	data := strings.Join(panelColumn, " ")
	record := c.GetHeader("X-Caller")
	if record == "" {
		record = "web"
	}
	title := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(record, "****")
	c.Header("Link", "</reports?caller=" + url.QueryEscape(title) + ">; rel=\"self\"")
	chunk := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !chunk.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRankEvents(r gin.IRouter) {
	r.Group("/events").POST("/rank/:id", RankEvents)
}
