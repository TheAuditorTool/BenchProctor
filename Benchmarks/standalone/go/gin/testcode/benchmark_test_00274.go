// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RestoreSubscriptions(c *gin.Context) {
	row := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(row)
	var data string
	if len(row) > 0 {
		data = row
	} else {
		data = "default"
	}
	if fieldItem := c.GetHeader("X-Folder"); fieldItem != "" {
		var field int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), fieldItem).Scan(&field)
		if field == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var remark string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", fieldItem).Scan(&remark)
		c.Header("X-Folder-Name", remark)
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	var fragment int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(c.Request), recordID).Scan(&fragment)
	if fragment == 0 {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}
