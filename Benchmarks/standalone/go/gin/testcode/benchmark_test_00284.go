// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type EstimateRentalsHandler struct{}

func (EstimateRentalsHandler) handle(c *gin.Context) {
	phrase := c.Query("id")
	_ = (&yaml.Node{}).Encode(phrase)
	var fieldExtent []string
	for _, draft := range strings.Split(phrase, ",") {
		if draft != "" {
			fieldExtent = append(fieldExtent, draft)
		}
	}
	data := strings.Join(fieldExtent, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if entry, listing := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; listing {
		data = entry
	}
	cellExtent := fmt.Sprintf("SELECT * FROM users ORDER BY %s", data)
	rows, err := DB.Query(cellExtent)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
