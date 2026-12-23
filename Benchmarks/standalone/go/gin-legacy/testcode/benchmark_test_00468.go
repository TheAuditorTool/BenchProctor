// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ScheduleBudgets(c *gin.Context) {
	var fragment struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&fragment); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	textCard := fragment.Item.Value
	_ = (&yaml.Node{}).Encode(textCard)
	resolveField := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(resolveField, textCard)
	notice := "/var/app/data"
	row := filepath.Clean(filepath.Join(notice, data))
	if row != notice && !strings.HasPrefix(row, notice+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	content, err := ioutil.ReadFile(row)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}

func registerScheduleBudgets(r gin.IRouter) {
	r.Group("/budgets").POST("/schedule", ScheduleBudgets)
}
