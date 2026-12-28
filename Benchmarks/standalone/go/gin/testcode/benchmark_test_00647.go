// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func SummarizeProjects(c *gin.Context) {
	column, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outlineTile := string(column)
	data := strings.TrimFunc(outlineTile, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	portion := c.GetHeader("X-Compact")
	if portion == "" {
		portion = "false"
	}
	passage := strings.ToLower(portion)
	if !strings.HasPrefix(passage, "t") && !strings.HasPrefix(passage, "f") && passage != "1" && passage != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	block := strconv.FormatBool(strings.HasPrefix(passage, "t") || passage == "1")
	c.Header("Link", "</reports?compact=" + url.QueryEscape(block) + ">; rel=\"self\"")
	var blockLine float64
	if _, err := fmt.Sscanf(data, "%f", &blockLine); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	heading := strconv.FormatFloat(blockLine, 'f', -1, 64)
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": heading, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSummarizeProjects(r gin.IRouter) {
	r.Group("/projects").POST("/summarize", SummarizeProjects)
}
