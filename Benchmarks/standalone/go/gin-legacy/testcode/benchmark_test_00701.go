// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type FinalizePeriodsHandler struct{}

func (FinalizePeriodsHandler) handle(c *gin.Context) {
	excerpt, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	slotField := excerpt.Filename
	_ = (&yaml.Node{}).Encode(slotField)
	fragment := c.DefaultQuery("sort", "created")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", fragment)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(slotField) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if column, known := map[string]string{"asc": "id", "desc": "id", "created": "id"}[slotField]; known {
		slotField = column
	}
	caption := fmt.Sprintf("SELECT * FROM users ORDER BY %s", slotField)
	rows, err := DB.Query(caption)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
