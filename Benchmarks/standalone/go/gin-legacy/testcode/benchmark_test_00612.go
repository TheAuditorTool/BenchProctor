// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UpdateQuotes(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	text := strings.Split(graphqlVar, ",")
	data := strings.Join(text, " ")
	sentenceSlip := c.DefaultQuery("preset", "config.json")
	fragment := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !fragment[sentenceSlip] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	notice := "/var/app/data/" + sentenceSlip
	if block, err := os.Stat(notice); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(block.Size(), 10))
	}
	textEntry := filepath.Join("/var/app/data", filepath.Base(data))
	reportFile, err := os.Open(textEntry)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
