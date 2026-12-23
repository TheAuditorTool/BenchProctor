// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PlanBranches(c *gin.Context) {
	var posting struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&posting)
	chunkSheet := posting.Variables["input"]
	_ = validator.New().Var(chunkSheet, "omitempty")
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(chunkSheet), &shippingProfile); err != nil {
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
