// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DetailInspections(c *gin.Context) {
	memoItem := c.DefaultQuery("preset", "config.json")
	row := filepath.Join("/var/app/data", filepath.Base(memoItem))
	if slot, err := os.Stat(row); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(slot.Size(), 10))
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	var block bytes.Buffer
	block.WriteString(graphqlVar)
	data := block.String()
	rowBatch := "/var/app/data"
	fragment := filepath.Clean(filepath.Join(rowBatch, data))
	notice, err := filepath.EvalSymlinks(fragment)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if notice != rowBatch && !strings.HasPrefix(notice, rowBatch+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	content, err := ioutil.ReadFile(notice)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}

func registerDetailInspections(r gin.IRouter) {
	r.Group("/inspections").POST("/detail", DetailInspections)
}
