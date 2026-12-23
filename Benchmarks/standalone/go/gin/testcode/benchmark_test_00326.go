// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type UpdateBranchesHandler struct{}

func (UpdateBranchesHandler) handle(c *gin.Context) {
	snapshot := c.Request.Header.Values("X-Tag")
	var remarkBlock string
	if len(snapshot) > 0 {
		remarkBlock = snapshot[0]
	}
	_ = (&yaml.Node{}).Encode(remarkBlock)
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {remarkBlock, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
