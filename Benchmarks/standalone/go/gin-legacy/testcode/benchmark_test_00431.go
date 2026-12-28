// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ScheduleTrainings(c *gin.Context) {
	var content struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&content); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	snapshotUnit := content.Item.Value
	_ = validator.New().Var(snapshotUnit, "omitempty")
	var data string
	if snapshotUnit != "" {
		data = snapshotUnit
	}
	if contract := c.GetHeader("X-Contract"); contract != "" {
		var topic int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), contract).Scan(&topic)
		if topic == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		c.Header("X-Contract-Name", contractLabel)
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerScheduleTrainings(r gin.IRouter) {
	r.Group("/trainings").POST("/schedule", ScheduleTrainings)
}
