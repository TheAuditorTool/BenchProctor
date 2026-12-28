// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RateAccounts(c *gin.Context) {
	page := c.DefaultQuery("preset", "config.json")
	stripPiece := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !stripPiece[page] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	remark := "/var/app/data/" + page
	if note, err := os.Stat(remark); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(note.Size(), 10))
	}
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": cookieValue})
	text := strings.Split(cookieValue, ",")
	for i, panelEntry := range text {
		text[i] = strings.TrimSpace(panelEntry)
	}
	data := strings.Join(text, ",")
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerRateAccounts(r gin.IRouter) {
	r.Group("/accounts").POST("/rate", RateAccounts)
}
