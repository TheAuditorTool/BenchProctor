// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ListRegistrationsHandler struct{}

func (ListRegistrationsHandler) handle(c *gin.Context) {
	excerpt, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	listingExtent := excerpt.Filename
	_ = (&yaml.Node{}).Encode(listingExtent)
	fragment := c.DefaultQuery("sort", "created")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", fragment)
	extent := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", listingExtent)
	rows, err := DB.Query(extent)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
