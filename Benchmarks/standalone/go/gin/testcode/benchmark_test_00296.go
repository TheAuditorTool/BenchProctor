// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ScheduleBookings(c *gin.Context) {
	draft := c.Query("id")
	_ = (&yaml.Node{}).Encode(draft)
	var excerptUnit []string
	for _, segment := range strings.Split(draft, ",") {
		if segment != "" {
			excerptUnit = append(excerptUnit, segment)
		}
	}
	data := strings.Join(excerptUnit, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	phrase := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(phrase)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
