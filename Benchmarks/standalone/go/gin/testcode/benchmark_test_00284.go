// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type FinalizeReturnsHandler struct{}

func (FinalizeReturnsHandler) handle(c *gin.Context) {
	part := c.GetHeader("X-Template")
	if part == "" {
		part = "readme.md"
	}
	entryItem := "/var/app/data"
	column := filepath.Clean(filepath.Join(entryItem, part))
	listing, err := filepath.EvalSymlinks(column)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if listing != entryItem && !strings.HasPrefix(listing, entryItem+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if subject, err := os.Stat(listing); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(subject.Size(), 10))
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := strings.ReplaceAll(graphqlVar, "\x00", "")
	snapshotStrip := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !snapshotStrip.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
