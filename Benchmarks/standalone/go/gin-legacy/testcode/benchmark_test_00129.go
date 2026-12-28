// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/csv"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

type SplitVenuesHandler struct{}

func (SplitVenuesHandler) handle(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = jwt.MapClaims{"value": basicUser}
	section := context.WithValue(context.Background(), ctxKey("request_value"), basicUser)
	data, _ := section.Value(ctxKey("request_value")).(string)
	listingStrip := validator.New()
	listingStrip.RegisterValidation("schema", func(chunk validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(chunk.Field().String())
	})
	if err := listingStrip.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
