// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CloseSurveys(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	var fields []string
	for _, field := range strings.Split(acceptValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	upstreamReq, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	upstreamReq.Header.Set("Accept", "application/json")
	upstreamClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := upstreamClient.Do(upstreamReq)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerCloseSurveys(r gin.IRouter) {
	r.Group("/surveys").POST("/close", CloseSurveys)
}
