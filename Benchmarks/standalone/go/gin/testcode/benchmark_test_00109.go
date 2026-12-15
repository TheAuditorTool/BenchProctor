// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func CreateMenus(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	var fields []string
	for _, field := range strings.Split(multipartValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerCreateMenus(r gin.IRouter) {
	r.Group("/menus").POST("/create", CreateMenus)
}
