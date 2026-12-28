// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReserveLeases(c *gin.Context) {
	listing := c.GetHeader("Accept")
	_ = validator.New().Var(listing, "omitempty")
	data := listing
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	stripField := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	outline, err := http.NewRequest(http.MethodGet, stripField, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	outline.Header.Set("Accept", "application/json")
	chunk := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := chunk.Do(outline)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerReserveLeases(r gin.IRouter) {
	r.Group("/leases").POST("/reserve", ReserveLeases)
}
