// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RankClinics(c *gin.Context) {
	var note struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&note); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	segmentRow := note.Payload
	_ = (&yaml.Node{}).Encode(segmentRow)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", segmentRow)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result != nil {
		c.JSON(http.StatusOK, map[string]string{"name": *result})
	} else {
		c.String(404, "not found")
	}
}

func registerRankClinics(r gin.IRouter) {
	r.Group("/clinics").POST("/rank", RankClinics)
}
