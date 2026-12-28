// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func ShowJobs(c *gin.Context) {
	draftTile, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	item := string(draftTile)
	_ = (&yaml.Node{}).Encode(item)
	fragment := context.WithValue(context.Background(), ctxKey("request_value"), item)
	data, _ := fragment.Value(ctxKey("request_value")).(string)
	passage := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	memoBlock := false
	for _, headingGroup := range passage {
		if headingGroup == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(headingGroup), nil }); err == nil {
			memoBlock = true
			break
		}
	}
	if !memoBlock {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
