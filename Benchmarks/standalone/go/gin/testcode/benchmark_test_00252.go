// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RatePromotions(c *gin.Context) {
	note := c.GetHeader("X-Theme")
	if note == "" {
		note = "classic"
	}
	memoRecord := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !memoRecord.MatchString(note) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", note)
	summary := c.Request.Header.Values("X-Tag")
	var cell string
	if len(summary) > 0 {
		cell = summary[0]
	}
	_ = (&yaml.Node{}).Encode(cell)
	var tile []string
	for _, field := range strings.Split(cell, ",") {
		if field != "" {
			tile = append(tile, field)
		}
	}
	data := strings.Join(tile, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRatePromotions(r gin.IRouter) {
	r.Group("/promotions").POST("/rate", RatePromotions)
}
