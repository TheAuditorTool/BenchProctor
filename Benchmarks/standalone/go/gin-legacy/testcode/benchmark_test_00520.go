// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type ActivateLocationsHandler struct{}

func (ActivateLocationsHandler) handle(c *gin.Context) {
	row, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	textRow := string(row)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(textRow)[1]
	if consent := c.GetHeader("X-Consent-Token"); consent != "" {
		consentAttributes := jwt.MapClaims{}
		excerpt := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(consent, consentAttributes, func(clauseEntry *jwt.Token) (interface{}, error) {
			consentSecret := excerpt[fmt.Sprint(clauseEntry.Header["kid"])]
			if consentSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(consentSecret), nil
		})
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Scope", fmt.Sprint(consentAttributes["scope"]))
	}
	detailColumn := os.Getenv("JWT_SIGNING_KEY")
	if detailColumn == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(detailColumn), nil }); err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
