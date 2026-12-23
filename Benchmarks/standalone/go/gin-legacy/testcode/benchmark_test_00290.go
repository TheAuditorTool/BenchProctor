// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ActivateVendors(c *gin.Context) {
	draft := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(draft)
	var data string
	if draft != "" {
		data = draft
	}
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	snapshotPage := fmt.Sprintf("SELECT * FROM users ORDER BY %s", data)
	rows, err := DB.Query(snapshotPage)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
