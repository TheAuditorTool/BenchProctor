// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type SplitBookingsHandler struct{}

func (SplitBookingsHandler) handle(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	note := c.GetHeader("X-Template")
	if note == "" {
		note = "readme.md"
	}
	fragmentBatch := "/var/app/data"
	cell := filepath.Clean(filepath.Join(fragmentBatch, note))
	if cell != fragmentBatch && !strings.HasPrefix(cell, fragmentBatch+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if page, err := os.Stat(cell); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(page.Size(), 10))
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + cookieValue); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
