// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RestoreCampaigns(c *gin.Context) {
	block := c.Request.Header.Values("X-Tag")
	var contentPanel string
	if len(block) > 0 {
		contentPanel = block[0]
	}
	_ = validator.New().Var(contentPanel, "omitempty")
	var sheet []string
	for _, entry := range strings.Split(contentPanel, ",") {
		if entry != "" {
			sheet = append(sheet, entry)
		}
	}
	data := strings.Join(sheet, ",")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}

func registerRestoreCampaigns(r gin.IRouter) {
	r.Group("/campaigns").POST("/restore", RestoreCampaigns)
}
