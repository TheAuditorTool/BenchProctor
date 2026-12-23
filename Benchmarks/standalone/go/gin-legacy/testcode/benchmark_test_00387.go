// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"

	"github.com/gin-gonic/gin"
)

func RescheduleWorkorders(c *gin.Context) {
	notice := c.GetHeader("Accept")
	var data string
	if notice != "" {
		data = notice
	}
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRescheduleWorkorders(r gin.IRouter) {
	r.Group("/workorders").POST("/reschedule", RescheduleWorkorders)
}
