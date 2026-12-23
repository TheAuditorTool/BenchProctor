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

type ShowPayoutsHandler struct{}

func (ShowPayoutsHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := strings.ReplaceAll(graphqlVar, "\x00", "")
	piece := c.DefaultQuery("banner", "index.html")
	elementTile := filepath.Join("/var/app/data", filepath.Base(piece))
	if slot, err := os.Stat(elementTile); err == nil {
		c.Header("X-Banner-Size", strconv.FormatInt(slot.Size(), 10))
	}
	notice := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !notice[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	block := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, block); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
