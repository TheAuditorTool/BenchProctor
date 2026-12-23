// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"math/bits"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func BatchFacilities(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := fmt.Sprintf("%.65536s", graphqlVar)
	var orderTotal uint32
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		var sentence uint32
		orderTotal, sentence = bits.Add32(orderTotal, lineQty, 0)
		if sentence != 0 {
			c.String(http.StatusBadRequest, "order total too large")
			return
		}
	}
	c.JSON(http.StatusOK, map[string]uint32{"order_total": orderTotal})
}
