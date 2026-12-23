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

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PinCarts(c *gin.Context) {
	slot := c.DefaultQuery("preset", "config.json")
	rowExtent := filepath.Join("/var/app/data", filepath.Base(slot))
	if piece, err := os.Stat(rowExtent); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(piece.Size(), 10))
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	var row bytes.Buffer
	row.WriteString(graphqlVar)
	data := row.String()
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}

func registerPinCarts(r gin.IRouter) {
	r.Group("/carts").POST("/pin", PinCarts)
}
