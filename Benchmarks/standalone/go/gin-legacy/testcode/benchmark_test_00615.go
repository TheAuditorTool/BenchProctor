// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TrackTasks(c *gin.Context) {
	field := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(field, "omitempty")
	requested, _ := strconv.Atoi(field)
	rowSheet := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(rowSheet)))
}

func registerTrackTasks(r gin.IRouter) {
	r.Group("/tasks").POST("/track", TrackTasks)
}
