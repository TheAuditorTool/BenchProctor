// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateForecasts(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	text := strings.Split(graphqlVar, ",")
	data := strings.Join(text, " ")
	pieceCard := c.DefaultQuery("preset", "config.json")
	notice := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !notice[pieceCard] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	piece := "/var/app/data/" + pieceCard
	if slot, err := os.Stat(piece); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(slot.Size(), 10))
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
