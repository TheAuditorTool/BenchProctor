// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func ShowRentals(c *gin.Context) {
	element := c.GetHeader("X-Locale")
	if element == "" {
		element = "en_US"
	}
	passagePart := validator.New()
	passagePart.RegisterValidation("schema", func(fragment validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(fragment.Field().String())
	})
	if err := passagePart.Var(element, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(element) + ">; rel=\"self\"")
	rowLeaf := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": rowLeaf}
	data := rowLeaf
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	cellLeaf := strings.ToLower(data)
	if !strings.HasPrefix(cellLeaf, "t") && !strings.HasPrefix(cellLeaf, "f") && cellLeaf != "1" && cellLeaf != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	noticeEntry := strconv.FormatBool(strings.HasPrefix(cellLeaf, "t") || cellLeaf == "1")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", noticeEntry); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerShowRentals(r gin.IRouter) {
	r.Group("/rentals").POST("/show", ShowRentals)
}
