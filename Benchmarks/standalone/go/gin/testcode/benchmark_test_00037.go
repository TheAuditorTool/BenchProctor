// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ResumePartnersHandler struct{}

func (ResumePartnersHandler) handle(c *gin.Context) {
	remark, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pageItem := string(remark)
	tidyPanel := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(tidyPanel, pageItem)
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
		c.String(http.StatusBadRequest, "invalid profile")
		return
	}
	if shippingProfile.Address != nil {
		shippingCity := shippingProfile.Address.City
		c.JSON(http.StatusOK, map[string]string{"city": shippingCity})
	} else {
		c.String(http.StatusBadRequest, "shipping address missing")
	}
}
