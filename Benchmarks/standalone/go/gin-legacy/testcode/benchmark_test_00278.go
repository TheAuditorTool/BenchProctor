// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func ApproveLessons(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(nestedValue)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(nestedValue)[1]
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
