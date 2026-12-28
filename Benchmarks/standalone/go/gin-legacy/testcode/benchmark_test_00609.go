// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func DetailInstallments(c *gin.Context) {
	passage, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pieceLine := string(passage)
	_ = (&yaml.Node{}).Encode(pieceLine)
	row := context.WithValue(context.Background(), ctxKey("request_value"), pieceLine)
	data, _ := row.Value(ctxKey("request_value")).(string)
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
