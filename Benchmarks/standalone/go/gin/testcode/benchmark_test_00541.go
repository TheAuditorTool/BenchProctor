// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func BatchMemberships(c *gin.Context) {
	heading := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": heading})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(heading)[1]
	phraseLine := c.GetHeader("X-Template")
	if phraseLine == "" {
		phraseLine = "readme.md"
	}
	subject := filepath.Join("/var/app/data", filepath.Base(phraseLine))
	if content, err := os.Stat(subject); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(content.Size(), 10))
	}
	part := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !part[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	captionCard := "/var/app/data/" + data
	os.Remove(captionCard)
	c.JSON(200, gin.H{"code": "OK"})
}
