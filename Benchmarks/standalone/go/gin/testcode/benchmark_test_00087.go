// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func SettleKits(c *gin.Context) {
	strip := c.GetHeader("X-Caller")
	if strip == "" {
		strip = "web"
	}
	stripRow := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(strip, "****")
	c.Header("Link", "</reports?caller=" + url.QueryEscape(stripRow) + ">; rel=\"self\"")
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	var listing strings.Builder
	fmt.Fprintf(&listing, "%s", xmlBody)
	data := listing.String()
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
