// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReassignRentals(c *gin.Context) {
	detail := c.PostForm("multipart_field")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(detail)[1]
	segmentGroup := c.GetHeader("X-Zoom")
	if segmentGroup == "" {
		segmentGroup = "1.5"
	}
	var field float64
	if _, err := fmt.Sscanf(segmentGroup, "%f", &field); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	snapshot := strconv.FormatFloat(field, 'f', -1, 64)
	c.Header("Link", "</reports?zoom=" + url.QueryEscape(snapshot) + ">; rel=\"self\"")
	summary := strings.ToLower(data)
	if !strings.HasPrefix(summary, "t") && !strings.HasPrefix(summary, "f") && summary != "1" && summary != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	pageBlock := strconv.FormatBool(strings.HasPrefix(summary, "t") || summary == "1")
	log.Printf("User action: %s", pageBlock)
	c.JSON(200, gin.H{"code": "OK"})
}
