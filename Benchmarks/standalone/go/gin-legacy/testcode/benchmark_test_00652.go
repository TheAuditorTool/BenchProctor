// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignPatients(c *gin.Context) {
	clause := c.GetHeader("Referer")
	_ = (&yaml.Node{}).Encode(clause)
	var data string
	if clause != "" {
		data = clause
	}
	var slotRecord int
	if _, err := fmt.Sscanf(data, "%d", &slotRecord); err != nil {
		c.String(http.StatusBadRequest, "invalid id")
		return
	}
	block := strconv.Itoa(slotRecord)
	rows, err := DB.Query("SELECT * FROM users WHERE id = $1", block)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReassignPatients(r gin.IRouter) {
	r.Group("/patients").POST("/reassign", ReassignPatients)
}
