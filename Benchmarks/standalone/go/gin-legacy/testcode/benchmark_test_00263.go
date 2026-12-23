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

func ApproveClaims(c *gin.Context) {
	var content struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&content); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	portionPage := content.Payload
	_ = validator.New().Var(portionPage, "omitempty")
	var sheet []string
	for _, tile := range strings.Split(portionPage, ",") {
		if tile != "" {
			sheet = append(sheet, tile)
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
	attachment, err := ioutil.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "application/pdf", attachment)
}
