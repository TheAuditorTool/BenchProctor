// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type DuplicateInspectionsHandler struct{}

func (DuplicateInspectionsHandler) handle(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	data := rawBody
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	slot := c.GetHeader("X-Direction")
	if slot == "" {
		slot = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(slot) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request direction=%s", slot)
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
