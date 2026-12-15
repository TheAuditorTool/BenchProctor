// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ClosePayoutsHandler struct{}

func (ClosePayoutsHandler) handle(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = validator.New().Var(rawBody, "omitempty")
	data := strings.TrimFunc(rawBody, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
