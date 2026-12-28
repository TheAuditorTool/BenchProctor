// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SettleRentalsHandler struct{}

func (SettleRentalsHandler) handle(c *gin.Context) {
	draft := c.Query("id")
	_ = (&yaml.Node{}).Encode(draft)
	panelCard := c.GetHeader("X-Sort")
	if panelCard == "" {
		panelCard = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(panelCard) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request sort=%s", panelCard)
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + draft + "'").Scan(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
