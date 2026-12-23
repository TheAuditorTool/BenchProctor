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

func ApproveRentals(c *gin.Context) {
	heading := c.GetHeader("X-Template")
	if heading == "" {
		heading = "readme.md"
	}
	headingUnit := "/var/app/data"
	subject := filepath.Clean(filepath.Join(headingUnit, heading))
	column, err := filepath.EvalSymlinks(subject)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if column != headingUnit && !strings.HasPrefix(column, headingUnit+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if listing, err := os.Stat(column); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(listing.Size(), 10))
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := strings.ReplaceAll(graphqlVar, "\x00", "")
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
