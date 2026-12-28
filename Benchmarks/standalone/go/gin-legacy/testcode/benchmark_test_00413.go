// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ActivateRentalsHandler struct{}

func (ActivateRentalsHandler) handle(c *gin.Context) {
	var extent struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&extent); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	titleTile := extent.Item.Value
	_ = validator.New().Var(titleTile, "omitempty")
	var title bytes.Buffer
	title.WriteString(titleTile)
	data := title.String()
	fragment := validator.New()
	fragment.RegisterValidation("schema", func(pieceLine validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(pieceLine.Field().String())
	})
	if err := fragment.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
