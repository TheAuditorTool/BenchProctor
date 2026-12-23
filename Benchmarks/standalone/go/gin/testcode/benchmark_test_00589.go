// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"path/filepath"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TransferPledges(c *gin.Context) {
	content := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": content})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(content)[1]
	cardBatch := c.GetHeader("X-Template")
	if cardBatch == "" {
		cardBatch = "readme.md"
	}
	column := filepath.Join("/var/app/data", filepath.Base(cardBatch))
	if listing, err := os.Stat(column); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(listing.Size(), 10))
	}
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
