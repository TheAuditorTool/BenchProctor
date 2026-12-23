// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RateBadges(c *gin.Context) {
	var sample struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&sample); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	slotExtent := sample.Payload
	_ = validator.New().Var(slotExtent, "omitempty")
	var sheet []string
	for _, record := range strings.Split(slotExtent, ",") {
		if record != "" {
			sheet = append(sheet, record)
		}
	}
	data := strings.Join(sheet, ",")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	var tile int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(c.Request), recordID).Scan(&tile)
	if tile == 0 {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}

func registerRateBadges(r gin.IRouter) {
	r.Group("/badges").POST("/rate", RateBadges)
}
