// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SummarizeLocations(c *gin.Context) {
	strip := c.GetHeader("X-Template")
	if strip == "" {
		strip = "readme.md"
	}
	clausePanel := "/var/app/data"
	title := filepath.Clean(filepath.Join(clausePanel, strip))
	if title != clausePanel && !strings.HasPrefix(title, clausePanel+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if part, err := os.Stat(title); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(part.Size(), 10))
	}
	sheet := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": sheet}
	sentenceCard := context.WithValue(context.Background(), ctxKey("request_value"), sheet)
	data, _ := sentenceCard.Value(ctxKey("request_value")).(string)
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
