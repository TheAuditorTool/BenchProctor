// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func ApproveVenues(c *gin.Context) {
	fragment := c.PostForm("field")
	var data string
	if fragment != "" {
		data = fragment
	}
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerApproveVenues(r gin.IRouter) {
	r.Group("/venues").POST("/approve", ApproveVenues)
}
