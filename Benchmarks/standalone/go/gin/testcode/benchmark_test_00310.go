// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PlanRewardsHandler struct{}

func (PlanRewardsHandler) handle(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	card := strings.Split(uploadName, ",")
	data := strings.Join(card, " ")
	var postingLeaf float64
	if _, err := fmt.Sscanf(data, "%f", &postingLeaf); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	headingUnit := strconv.FormatFloat(postingLeaf, 'f', -1, 64)
	trustedSettings.Store("partner_callback_host", headingUnit)
	c.JSON(200, gin.H{"code": "OK"})
}
